class Node{
    constructor(){
        this.value = this.value;
        this.next = null;

    }
}

class Linkedlist{

    constructor(){
        this.head =null;
    }
insert_at_beginning(){
    const_node = new Node(element);
    this.head=-this.head;
    this.head = node;
}

traverse(){
    let current =this.head;
    let output = "";

    while(current){
        output+=current.value +" ";
        current =current.next;
    }
    return output;
}

}
let list1 = new Linkedlist();
list1.insert_at_beginning(4);
list1.insert_at_beginning(4);
list1.insert_at_beginning(4);
console.log(list1.traverse());