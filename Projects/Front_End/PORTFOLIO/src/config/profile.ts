export const profile = {
  name: "Swetha",
  role: "Full Stack Developer & UI/UX Designer",
  email: "swetha@example.com",
  phone: "",
  location: "India",
  social: {
    github: "https://github.com/your-username",
    linkedin: "https://www.linkedin.com/in/your-handle/",
  },
  currentYear: new Date().getFullYear(),
};

export const initials = profile.name
  .split(/\s+/)
  .filter(Boolean)
  .map((part) => part[0]!.toUpperCase())
  .join("");
