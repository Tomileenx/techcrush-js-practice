// 10. Bonus SummarizeStudent

function gradeScore(score) {
    if (score >= 70 && score <= 100) {
        return "A";
    } else if (score >= 60 && score <= 69) {
        return "B"
    } else if (score >= 50 && score <= 59) {
        return "C";
    } else if (score >= 40 && score <= 49) {
        return "D";
    } else if (score < 40) {
        return "F";
    } else {
        return "No grade set for this score";
    }
}


function SummarizeStudent() {
    const student1 = {name: "Tomi", score: 100};
    const student2 =  {name: "Esther", score: 100};
    const student3 = {name: "Amara", score: 88};

    const students = [student1, student2, student3];

    const newStudents = students.map((student) => 
        `${student.name} scored ${student.score} - ${gradeScore(student.score)}`
    );

    return newStudents;
}

console.log(SummarizeStudent());