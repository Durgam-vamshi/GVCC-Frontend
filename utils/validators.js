export const validateEnquiry = (data) => {
  const errors = {};

  if (!data.name || data.name.trim() === "") {
    errors.name = "Name is required";
  }

  if (!data.email || data.email.trim() === "") {
    errors.email = "Email is required";
  } else if (!/^\S+@\S+\.\S+$/.test(data.email)) {
    errors.email = "Enter a valid email";
  }

  if (!data.message || data.message.trim() === "") {
    errors.message = "Message is required";
  }

  return errors;
};
