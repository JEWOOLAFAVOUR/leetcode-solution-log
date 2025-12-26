// // const phoneBook = new Map<string, number>();

// // phoneBook.set("Alice", 1234567890);
// // phoneBook.set("Bob", 9876543210);

// // console.log(phoneBook);
// // console.log(phoneBook.get("Alice"));

// // console.log(phoneBook.has("Alice"));

// const studentGrades = new Map<string, number>();

// studentGrades.set("John", 85);
// studentGrades.set("Jane", 92);
// studentGrades.set("Jim", 78);

// if (studentGrades.has("Jane")) {
//   console.log("Jane exists!");
// }

// const johnGrade = studentGrades.get("John");
// console.log(`John's grade: ${johnGrade}`);

// console.log(studentGrades);

function twoSum(nums: number[], target: number): number[] {
  const seen = new Map<number, number>();

  for (let i = 0; i < nums.length; i++) {
    const current = nums[i];
    const complement = target - current;

    if (seen.has(complement)) {
      return [seen.get(complement)!, i];
    }
    seen.set(current, i);
  }
  return [];
}

const result = twoSum([2, 7, 11, 15], 9);
console.log(result);
 