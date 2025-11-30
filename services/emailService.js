function sendEmail(to, subject, message) {
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log(`Email sent to ${to}: ${subject}`);
      resolve(true);
    }, 1000); // simulate async email send
  });
}

module.exports = { sendEmail };
