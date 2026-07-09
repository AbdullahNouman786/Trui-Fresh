import nodemailer from 'nodemailer'

let transporterPromise = null

function buildTransporter() {
  const { EMAIL_HOST, EMAIL_PORT, EMAIL_USER, EMAIL_PASS } = process.env

  if (EMAIL_USER && EMAIL_PASS) {
    return Promise.resolve(
      nodemailer.createTransport({
        host: EMAIL_HOST || 'smtp.gmail.com',
        port: Number(EMAIL_PORT) || 587,
        secure: Number(EMAIL_PORT) === 465,
        auth: { user: EMAIL_USER, pass: EMAIL_PASS },
      })
    )
  }

  // No SMTP credentials configured — fall back to a disposable Ethereal
  // test inbox so the checkout flow still works end-to-end in development.
  return nodemailer.createTestAccount().then((testAccount) =>
    nodemailer.createTransport({
      host: 'smtp.ethereal.email',
      port: 587,
      secure: false,
      auth: { user: testAccount.user, pass: testAccount.pass },
    })
  )
}

function getTransporter() {
  if (!transporterPromise) {
    transporterPromise = buildTransporter()
  }
  return transporterPromise
}

function formatOrderEmail(order) {
  const { shipping, items, total, _id, createdAt } = order

  const itemRows = items
    .map(
      (item) =>
        `- ${item.name} x${item.qty} @ $${item.price.toFixed(2)} = $${(item.price * item.qty).toFixed(2)}`
    )
    .join('\n')

  const text = `New order received (#${_id})
Placed: ${new Date(createdAt || Date.now()).toLocaleString()}

Customer
  Name: ${shipping.name}
  Email: ${shipping.email}
  Phone: ${shipping.phone}
  Address: ${shipping.address}
  Message: ${shipping.message || '(none)'}

Order items
${itemRows}

Total: $${total.toFixed(2)}
`

  const html = `
    <h2>New order received</h2>
    <p><strong>Order ID:</strong> ${_id}</p>
    <p><strong>Placed:</strong> ${new Date(createdAt || Date.now()).toLocaleString()}</p>
    <h3>Customer</h3>
    <ul>
      <li><strong>Name:</strong> ${shipping.name}</li>
      <li><strong>Email:</strong> ${shipping.email}</li>
      <li><strong>Phone:</strong> ${shipping.phone}</li>
      <li><strong>Address:</strong> ${shipping.address}</li>
      <li><strong>Message:</strong> ${shipping.message || '(none)'}</li>
    </ul>
    <h3>Order items</h3>
    <table border="1" cellpadding="6" cellspacing="0">
      <thead><tr><th>Item</th><th>Qty</th><th>Price</th><th>Subtotal</th></tr></thead>
      <tbody>
        ${items
          .map(
            (item) =>
              `<tr><td>${item.name}</td><td>${item.qty}</td><td>$${item.price.toFixed(2)}</td><td>$${(item.price * item.qty).toFixed(2)}</td></tr>`
          )
          .join('')}
      </tbody>
    </table>
    <p><strong>Total: $${total.toFixed(2)}</strong></p>
  `

  return { text, html }
}

export async function sendOrderNotification(order) {
  const transporter = await getTransporter()
  const { text, html } = formatOrderEmail(order)

  const info = await transporter.sendMail({
    from: `"Soap Co. Storefront" <${process.env.EMAIL_USER || 'no-reply@soapco.test'}>`,
    to: process.env.OWNER_EMAIL || process.env.EMAIL_USER,
    subject: `New order #${order._id} from ${order.shipping.name}`,
    text,
    html,
  })

  const previewUrl = nodemailer.getTestMessageUrl(info)
  if (previewUrl) {
    console.log(`Order email preview (Ethereal, no real SMTP configured): ${previewUrl}`)
  }

  return info
}
