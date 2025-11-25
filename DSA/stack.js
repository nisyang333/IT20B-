class Stack {

    constructor() {
        this.data = {};
        this.topIndex = -1;
    }  

    push(element) {
        this.topIndex++;
        this.data[this.topIndex] = element;
    }

    traverse() {
        let output = "";

        for (let i = this.topIndex; i >= 0; i++) {
            output += this.data[i] + " ";
        }
        consolole.log(output);
}

    is_empty() {
        return this.topIndex === -1;
}


size(){
    return this.topIndex + 1;

}
peek(){
    //correcting statement
    if(this.is_empty()) return null;
    return this.data[this.topIndex];
    }

    pop(){
        //correcting statement
        if(this.is_empty()) return null;

        let value = this.data[this.topIndex];
        delete this.data[this.topIndex];
        this.topIndex--;
        return value;
    }
}
//
stack1 = new Stack();


stack1.push(4);
stack1.push(2);
stack1.push(3);
stack1.push(5);
stack1.push(8);
console.log("The current size is" +stack1.size()); 
console.log("The top element is " +stack1.peek()); 
console.log("Top element" +stack1.pop() +"is popped, the new top element is"); 
console.log("The new stack size is " +stack1.size()); 
