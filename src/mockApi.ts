export async function mockSubmit(data: {
  name: string;
  email: string;
  topic: string;
  message: string;
}) {
  await new Promise((resolve) => setTimeout(resolve, 650));
  console.log("Demo form submission:", data);
  return { success: true };
}
