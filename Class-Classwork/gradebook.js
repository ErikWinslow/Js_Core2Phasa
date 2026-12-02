class GradeBook {
    #StudentName
    #grades
    #Students
    constructor (StudentName, ...grade) {
        
        if (typeof StudentName !== "string") throw new Error("StudentName is not string") ;
        
        this.#StudentName = StudentName.trim() ;
        
        if (this.#StudentName === "") throw new Error("StudentName has a empty name") ;

        this.#grades = grade.map(grade => this.CheckValidation(grade));

        this.#Students = [] ;
    }
    get name () {
        return this.#StudentName ;
    }
    CheckValidation (grade) {
        if (!Number.isInteger(grade) || !(grade >= 0 && grade <= 100)){ 
            throw new Error("You entered a non-integer number or you entered a value outside the range of 0 to 100") ; 
        }

        return grade ;
    }
    StudentsHistory() {
        
        this.#Students.push({StudentName : this.#StudentName , StudentGrade: [...this.#grades]})

        return this.#Students ;
    }
    GetStudentsGrades (StudentName) {

        let Find_Student_Grades = this.#Students.find(element => element.StudentName.toLowerCase() === StudentName.trim().toLowerCase()) ;
    
        return Find_Student_Grades.StudentGrade;
    }
    AverageGrade () {
        if (this.#grades.length === 0)  return null ;

        let SumNumber = this.#grades.reduce((element, currentValue) => 
           element + currentValue , 0
        ) ;

        let Average = Math.round((SumNumber / this.#grades.length) * 10) / 10;

        return Average ;
    } // es es matemi....
    StudentHasPassed (StudentName) {

        if (typeof StudentName !== "string") return false
         
        let LastStudentGrade = this.#Students.find(element => element.StudentName.toLowerCase() === StudentName.trim().toLowerCase());

        if (LastStudentGrade.StudentGrade.length === 0) return false ;

        let LastGrade = LastStudentGrade.StudentGrade.at(-1) ;

        if (LastGrade >= 60 && LastGrade <= 100) {
            return true
        } else {
            return false ;
        }  

    }

}

class Group {
    #name
    #students = []

    constructor (name) {

       if (typeof name !== "string") throw new Error("StudentName is not string") ;
       
       this.#name = name.trim() ;
       
       if (this.#name === "") throw new Error("StudentName has a empty name") ;
    }
    addingStudent(student) {

        if (!(student instanceof GradeBook)) {return false}
        
        let UniqueStudentsGroup = this.#students.some(element => element.name.toLowerCase() === student.name.toLowerCase()) ;

        if(UniqueStudentsGroup) return false ;

        this.#students.push(student)

        return true ;

    }
    BestStudent () {
        const Best_Student = this.#students.reduce((best , student) => {
           const avg = student.AverageGrade() ;
            if (avg === null) return best ;

            if (best === null) return student ;

            if (avg > best.AverageGrade()) {
                  return student;
            }

            return best;
          
        }, null)

        return Best_Student !== null ? Best_Student.name : null ; // chishtn asac gpt-em ogtagorcel
    }
    FallingGroup () {
        let FallingStudents = [] ;

        for (const students of this.#students) {
            let avg = student.AverageGrade() ;

            if (avg === null) continue ;
            
            if (!student.StudentHasPassed(student.name)) {
                FallingStudents.push(student.name) ;
            }
        }

        return FallingStudents;
    } //  googleci uzumey filter map ogtagorcey bayc senc inz tvuma aveli heshta haskanal

}

const gd = new GradeBook ("Gevorg" , 80 , 70 , 65) ;

const group = new Group ("Javascript") ;

console.log(gd.CheckValidation(80))

console.log(gd.StudentsHistory())

console.log(gd.GetStudentsGrades("Gevorg"))

console.log(gd.AverageGrade())

console.log(gd.StudentHasPassed("Gevorg"))

console.log(group.BestStudent())