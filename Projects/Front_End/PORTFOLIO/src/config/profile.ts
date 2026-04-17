export const profile = {
  name: "Swetha",
  role: "Python Developer, Frontend Developer, Artifical Intelligence Developer, Machine learning developer & Software Developer",
  email: "prabhuswetha331@gmail.com",
  phone: "+919123578642",
  location: "India",
  social: {
    github: "https://github.com/SwethaPrabhu14",
    linkedin: "https://www.linkedin.com/in/swethaprabhu14",
  },
  currentYear: new Date().getFullYear(),
};

export const initials = profile.name
  .split(/\s+/)
  .filter(Boolean)
  .map((part) => part[0]!.toUpperCase())
  .join("");