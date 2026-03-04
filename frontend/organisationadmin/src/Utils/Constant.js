export const regex = {
  userId: /^[a-zA-Z0-9._]{8,12}$/,
  organisationId: /^[a-zA-Z0-9._]{8}$/,
  organisationName: /^[a-zA-Z ]+$/,
  password:
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/,
  text: /^[a-zA-Z ]{1,}$/,
};

const chars =
  "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789._";

export const generateRandomUserId = () => {
  const length = Math.floor(Math.random() * 5) + 8; // 8-12 characters
  let userId = "";

  for (let i = 0; i < length; i++) {
    userId += chars.charAt(Math.floor(Math.random() * chars.length));
  }

  return userId;
};

export const generateRandomOrganisationId = () => {
  const prefixes = ["org", "comp", "corp"];
  const randomPrefix = prefixes[Math.floor(Math.random() * prefixes.length)];
  const randomNum = Math.floor(Math.random() * 1000)
    .toString()
    .padStart(3, "0");

  // Combine to make exactly 8 characters
  // Example: org_123 (7 chars) + random letter = 8 chars
  // or comp123 (7 chars) + random letter = 8 chars
  const base = `${randomPrefix}${randomNum}`; // This is 6-7 chars
  const remainingLength = 8 - base.length;

  let result = base;
  for (let i = 0; i < remainingLength; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }

  return result;
};

export const generateReadablePassword = () => {
  const passwordCharSet = {
    words: [
      "Blue",
      "Red",
      "Green",
      "Yellow",
      "Purple",
      "Orange",
      "Cat",
      "Dog",
      "Bird",
      "Fish",
      "Lion",
      "Bear",
      "Happy",
      "Sad",
      "Fast",
      "Slow",
      "Big",
      "Small",
      "Jump",
      "Run",
      "Walk",
      "Sing",
      "Dance",
      "Play",
    ],
    numbers: Math.floor(Math.random() * 100)
      .toString()
      .padStart(2, "0"),
    specialChars: ["!", "@", "#", "$", "%", "^", "&", "*"],
  };

  const word1 =
    passwordCharSet?.words[
      Math.floor(Math.random() * passwordCharSet?.words.length)
    ];
  const word2 =
    passwordCharSet?.words[
      Math.floor(Math.random() * passwordCharSet?.words.length)
    ];
  const special =
    passwordCharSet?.specialChars[
      Math.floor(Math.random() * passwordCharSet?.specialChars.length)
    ];

  // Ensure at least one uppercase, one lowercase, one number, one special
  let password = word1 + word2 + passwordCharSet?.numbers + special;

  // Check if we have all required character types
  // Add missing character types if needed
  if (!/[a-z]/.test(password)) password += "x"; //hasLowercase
  if (!/[A-Z]/.test(password)) password += "X"; //hasUppercase
  if (!/[0-9]/.test(password)) password += "1"; //hasNumber
  if (!/[!@#$%^&*]/.test(password)) password += "!"; //hasSpecial

  return password;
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
