const emailRaw = prompt('შეიყვანე ელფოსტა:');
const email = emailRaw.trim().toLowerCase();

const atIndex = email.indexOf('@');
const login = email.slice(0, atIndex);
const domain = email.slice(atIndex + 1);

const isGmail = domain.includes('gmail');
const hiddenEmail = `${login[0]}***@${domain}`;

console.log(`ელფოსტა: ${email}`);
console.log(`სიგრძე: ${email.length}`);
console.log(`სახელი: ${login}`);
console.log(`დომენი: ${domain}`);
console.log(`Gmail-ია: ${isGmail}`);
console.log(`დამალული: ${hiddenEmail}`);

alert(`მადლობა! სიახლეებს გამოგიგზავნით მისამართზე ${hiddenEmail}`);