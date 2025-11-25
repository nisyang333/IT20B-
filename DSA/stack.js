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
        consolole.log(outpuy);
}
}

//
stack1 = new Stack();

stack1.push(4);
stack1.push(2);
stack1.push(3);
stack1.traverse();  