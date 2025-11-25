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
    
}
//
stack1 = new Stack();

console.log(stack1.is_empty());
stack1.push(4);
stack1.push(2);
stack1.push(3);
stack1.push(5);
stack1.push(8);
console.log(stack1.is_empty());
console.log(stack1.size()); 
console.log(stack1.peek()); 
console.log("The top element is " +stack1.peek()); 