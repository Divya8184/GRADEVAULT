function calculateCGPA()
{
    let name =
    document.getElementById(
    "studentName"
    ).value;

    if(name === "")
    {
        alert(
        "Please enter student name"
        );
        return;
    }

    let total = 0;

    for(let i=1;i<=10;i++)
    {
        let mark =
        document.getElementById(
        "m"+i
        ).value;

        if(mark === "")
        {
            alert(
            "Please enter all subject marks"
            );
            return;
        }

        mark = Number(mark);

        if(mark < 0 || mark > 100)
        {
            alert(
            "Marks must be between 0 and 100"
            );
            return;
        }

        total += mark;
    }

    let percentage =
    (total / 1000) * 100;

    let cgpa =
    percentage / 9.5;

    let grade;

    if(percentage >= 90)
    {
        grade = "A+";
    }
    else if(percentage >= 80)
    {
        grade = "A";
    }
    else if(percentage >= 70)
    {
        grade = "B";
    }
    else if(percentage >= 60)
    {
        grade = "C";
    }
    else if(percentage >= 50)
    {
        grade = "D";
    }
    else
    {
        grade = "Fail";
    }

    let resultClass =
    grade === "Fail"
    ? "fail"
    : "pass";

    document.getElementById(
    "output"
    ).style.display =
    "block";

    document.getElementById(
    "output"
    ).innerHTML =

    `
    <h2>👤 Student : ${name}</h2>

    <h2>📊 Total Marks : ${total}/1000</h2>

    <h2>📈 Percentage : ${percentage.toFixed(2)}%</h2>

    <h2>🎯 CGPA : ${cgpa.toFixed(2)}</h2>

    <h2 class="${resultClass}">
    🏆 Grade : ${grade}
    </h2>
    `;
}
      