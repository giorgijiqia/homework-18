const bookRaw = '   the little prince  ';
const sentence = 'JavaScript is fun and JavaScript is everywhere';
const phoneRaw = ' 599-12-34-56 ';
const postTitle = '  My First JavaScript Project ';

//1 წიგნის სახელის გასწორება
console.log(`===== ნაწილი 1 =====`);

const book = bookRaw.trim();
const bookTitle = book[0].toUpperCase() + book.slice(1);

console.log(`სათაური: ${bookTitle}`);
console.log(`ყდაზე: ${book.toUpperCase()}`);
console.log(`სიმბოლოები: ${book.length}`);

//2 სიტყვების დათვლა და შეცვლა
console.log(`===== ნაწილი 2 =====`);

const words = sentence.split(' ');

console.log(`სიტყვები: ${words.length}`);
console.log(`პირველი სიტყვა: ${words[0]}`);
console.log(`JavaScript გვხვდება: ${sentence.split('JavaScript').length - 1}-ჯერ`);
console.log(`მოკლედ: ${sentence.replaceAll('JavaScript', 'JS')}`);

//3 ნომრის გასუფთავება და დამალვა
console.log(`===== ნაწილი 3 =====`);

const digits = phoneRaw.trim().replaceAll('-', '');

console.log(`ციფრები: ${digits} (${digits.length})`);
console.log(`ფორმატით: +995 ${digits.slice(0, 3)} ${digits.slice(3, 5)} ${digits.slice(5, 7)} ${digits.slice(7)}`);
console.log(`დამალული: *** ** ** ${digits.slice(-2)}`);

//4 სათაურიდან ბმულის შექმნა
console.log(`===== ნაწილი 4 =====`);

const slug = postTitle.trim().toLowerCase().replaceAll(' ', '-');

console.log(`slug: ${slug}`);
console.log(`ბმული: https://example.com/blog/${slug}`);

//5 შეყვანილი ტექსტის შემოწმება
console.log(`===== ნაწილი 5 =====`);

const post = prompt('დაწერე პოსტი:').trim();

console.log(`სიმბოლოები: ${post.length} / 280`);
console.log(`დარჩა: ${280 - post.length}`);
console.log(`სიტყვები: ${post.split(' ').length}`);
console.log(`პრევიუ: ${post.slice(0, 20)}...`);
console.log(`ჰეშთეგი აქვს: ${post.includes('#')}`);

alert(`პოსტი მზადაა: ${post.length} სიმბოლო`);