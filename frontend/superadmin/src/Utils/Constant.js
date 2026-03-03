export const regex = {
  userId: /^[a-zA-Z0-9._]{8,12}$/,
  organisationId: /^[a-zA-Z0-9._]{8}$/,
  organisationName: /^[a-zA-Z ]+$/,
  password:
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/,
  text: /^[a-zA-Z ]{1,}$/,
};

export const generateRandomUserId = () => {
  const chars =
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789._";
  const length = Math.floor(Math.random() * 5) + 8; // 8-12 characters
  let userId = "";

  for (let i = 0; i < length; i++) {
    userId += chars.charAt(Math.floor(Math.random() * chars.length));
  }

  return userId;
};

export const generateRandomOrganisationId = () => {
  const prefixes = ["org", "comp", "corp", "ent", "grp", "team"];
  const randomPrefix = prefixes[Math.floor(Math.random() * prefixes.length)];
  const randomNum = Math.floor(Math.random() * 10000)
    .toString()
    .padStart(4, "0");
  const randomLetters = Math.random()
    .toString(36)
    .substring(2, 5)
    .toUpperCase();

  // Randomly choose one format
  const formats = [
    `${randomPrefix}_${randomNum}`,
    `${randomLetters}${randomNum}`,
    `org_${randomLetters}`,
    `${randomPrefix}${randomNum}`,
  ];

  return formats[Math.floor(Math.random() * formats.length)];
};

export function isValidObject(value) {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value) &&
    Object.keys(value).length > 0
  );
}

export function isValidArray(value) {
  return Array.isArray(value) && value?.length > 0;
}
