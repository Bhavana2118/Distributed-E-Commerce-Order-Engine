const amqp = require("amqplib");

let channel = null;

exports.connectRabbit = async () => {
  const connection = await amqp.connect(process.env.RABBITMQ_URL);
  channel = await connection.createChannel();
  console.log("📨 RabbitMQ connected");
};

exports.publishEvent = async (queue, data) => {
  if (!channel) throw new Error("RabbitMQ channel not initialized");
  await channel.assertQueue(queue);
  channel.sendToQueue(queue, Buffer.from(JSON.stringify(data)));
};
