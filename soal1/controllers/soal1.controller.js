const service = require("../services/soal1.service");

exports.parseText = async (request, reply) => {
  try {
    const { text } = request.body;

    if (!text) {
      return reply.status(400).send({
        message: "text is required",
      });
    }

    const result = service.parseWhatsappMessage(text);

    return reply.send({
      message: "success",
      data: result,
    });
  } catch (error) {
    return reply.status(500).send({
      message: error.message,
    });
  }
};