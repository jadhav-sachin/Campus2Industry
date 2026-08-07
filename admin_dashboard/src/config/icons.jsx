const iconNames = [
  "icon-dashboard",
  "icon-users",
  "icon-projects",
  "icon-platform-analysis",
  "icon-profile"
];

const icons = iconNames.reduce((acc, name) => {
  const key = name.replace(/-/g, "_");

  acc[key] = new URL(
    `../assets/images/icons/${name}.png`,
    import.meta.url
  ).href;

  return acc;
}, {});

export default icons;