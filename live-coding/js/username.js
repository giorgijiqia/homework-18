// 1. სახელს ვკითხულობთ და ვასუფთავებთ
const firstNameRaw = prompt('სახელი (ლათინური ასოებით):');
console.log(`შეყვანილი: [${firstNameRaw}]`);

const firstNameClean = firstNameRaw.trim().toLowerCase();
console.log(`გასუფთავებული: [${firstNameClean}]`);

// 2. პირველი ასო — დიდი ხოლო დანარჩენი უცვლელად
const firstName = firstNameClean[0].toUpperCase() + firstNameClean.slice(1);
console.log(`სახელი: ${firstName}`);

// 3. გვარი  იგივე სამი ნაბიჯი
const lastNameRaw = prompt('გვარი (ლათინური ასოებით):');
const lastNameClean = lastNameRaw.trim().toLowerCase();
const lastName = lastNameClean[0].toUpperCase() + lastNameClean.slice(1);
console.log(`სრული სახელი: ${firstName} ${lastName}`);

// 4. მომხმარებლის სახელი და ინიციალები
const username = `${firstNameClean}.${lastNameClean}`;
const initials = `${firstName[0]}.${lastName[0]}.`;
console.log(`მომხმარებელი: ${username} (${username.length} სიმბოლო)`);
console.log(`ინიციალები: ${initials}`);

// 5. მისალმება ორ ხაზზე
alert(`გამარჯობა, ${firstName} ${lastName}!
შენი მომხმარებლის სახელია: ${username}`);