class student {
    constructor(name, dept) {
        this.name = name;
        this.dept = dept;
    }

    display() {
        console.log(`student: ${this.name}, Dept: ${this.dept}`);
    }
}
const obj=new student("DHEEKSHITH","CIVIL");
obj.display();