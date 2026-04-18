// 6. My profile object
const myProfile = {
    name: "Tomi",
    age: 26,
    country: "Nigeria",
    "Hobby": "Football"
}

function display(person) {
    return myProfile.name + " is " + myProfile.age + ", from " + myProfile.country +
    " and loves " + myProfile.Hobby
};

console.log(display("person"));
