// 7. Format name
function formatName(firstName, lastName) {
    const trimFirstname = firstName.trim();
    const trimLastname = lastName.trim();
    
    const fullname = trimLastname.toUpperCase() + " " 
    + trimFirstname.charAt(0).toUpperCase() + trimFirstname.slice(1);

    return fullname;
}

console.log(formatName(" esther ", " ogbu "));