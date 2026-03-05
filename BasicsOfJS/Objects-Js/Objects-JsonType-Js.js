// const user = new Object();
// console.log(typeof user);

const user = {}

user.id = "Subh214";
user.name = "Subham Kundu";
user.isLoggedIn = false;

console.log(user);

const regularUser = {
    email: "SubhamKundu@hotmail.com",
    username: {
        firstName : "Subham",
        lastName : "Kundu"
    }
}

console.log(regularUser.username.firstName)

const obj1 = {1: "a", 2: "b"}
const obj2 = {3: "a", 4: "b"}
const obj3 = {5: "a", 6: "b"}

const obj4 = {obj1, obj2};
console.log(obj4)

const obj5 = Object.assign({}, obj1, obj2, obj3);
console.log(obj5)

const obj6 = {...obj1, ...obj2};
console.log(obj6)

const ArrayOfObjects = [
    {name: "subham"},
    {fullname: "Subham Kundu"},
    {username : "SubhamKundu"}
]

console.log(ArrayOfObjects[2])

console.log(Object.keys(user))
console.log(Object.values(user))
console.log(Object.entries(user))
console.log(user.hasOwnProperty("fullname"))


const course = {
    coursename: "js in hindi",
    price: "999",
    courseInstructor: "hitesh"
}

console.log(course.courseInstructor)

const {courseInstructor} = course;
console.log(courseInstructor);

const {courseInstructor: teacher} = course;
console.log(teacher);
