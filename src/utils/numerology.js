/**
 * Reduces a number to a single digit by repeatedly adding its digits.
 * Example: 24 → 2+4 = 6, 40 → 4+0 = 4
 * @param {number} num - Number to reduce
 * @returns {number} Single digit (1-9)
 */
const reduceToSingleDigit = (num) => {
  while (num > 9) {
    num = String(num)
      .split('')
      .reduce((sum, digit) => sum + parseInt(digit, 10), 0);
  }
  return num;
};

/**
 * Calculates Mulank (Root Number) from the day of birth.
 * Mulank = Sum of digits of day, reduced to single digit.
 * Example: Day 24 → 2+4 = 6 → Mulank = 6
 * @param {number} day - Day of birth (1-31)
 * @returns {number} Mulank number (1-9)
 */
export const calculateMulank = (day) => {
  if (!day || day < 1 || day > 31) return null;
  return reduceToSingleDigit(day);
};

/**
 * Calculates Bhagyank (Destiny Number) from full date of birth.
 * Bhagyank = Sum of all digits in DD+MM+YYYY, reduced to single digit.
 * Example: 24/07/1998 → 2+4+0+7+1+9+9+8 = 40 → 4+0 = 4
 * @param {number} day - Day of birth
 * @param {number} month - Month of birth
 * @param {number} year - Year of birth
 * @returns {number} Bhagyank number (1-9)
 */
export const calculateBhagyank = (day, month, year) => {
  if (!day || !month || !year) return null;
  const dateStr = `${day}${month}${year}`;
  const sum = dateStr.split('').reduce((acc, char) => acc + parseInt(char, 10), 0);
  return reduceToSingleDigit(sum);
};
