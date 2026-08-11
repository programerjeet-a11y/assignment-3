// Problem 1
function studentIntroduction(student) {
  if (
    typeof student !== "object" ||
    student === null ||
    !("name" in student) ||
    !("age" in student) ||
    !("course" in student)
  ) {
    return "Invalid";
  }

  return `My name is ${student.name}. I am ${student.age} years old. I am learning ${student.course}.`;
}
// Problem 2
function filterActiveUsers(users) {
  if (!Array.isArray(users) || users.length === 0) {
    return "Invalid";
  }
  for (let user of users) {
    if (typeof user !== "object" || user === null || !("isActive" in user)) {
      return "Invalid";
    }
  }
  return users.filter((user) => user.isActive === true);
}
// Problem 3
function countHashtags(caption) {
  if (typeof caption !== "string") {
    return "Invalid";
  }

  const words = caption.split(" ");
  let hashtagCount = 0;
  let longestTag = "";

  for (let word of words) {
    if (word.startsWith("#")) {
      const tag = word.slice(1);

      hashtagCount++;
      if (tag.length > longestTag.length) {
        longestTag = tag;
      }
    }
  }

  return {
    hashtagCount: hashtagCount,
    longestTag: longestTag,
  };
}
// Problem 4
function bonusScore(scores) {
  if (!Array.isArray(scores) || scores.length === 0) {
    return "Invalid";
  }
  for (let score of scores) {
    if (typeof score !== "number" || Number.isNaN(score)) {
      return "Invalid";
    }
  }
  const updatedScores = scores.map((score) => score + 10);

  return updatedScores.reduce((total, score) => total + score, 0);
}
// Problem 5
function generateLeaderboard(students) {
  if (!Array.isArray(students) || students.length === 0) {
    return "Invalid";
  }
  for (let student of students) {
    if (
      typeof student !== "object" ||
      student === null ||
      !("name" in student) ||
      !("score" in student) ||
      typeof student.name !== "string" ||
      typeof student.score !== "number" ||
      Number.isNaN(student.score)
    ) {
      return "Invalid";
    }
  }
  const qualified = students.filter((student) => {
    return student.score >= 70;
  });
  const names = qualified.map((student) => {
    return student.name.toUpperCase();
  });
  return names.slice(0, 3);
}
