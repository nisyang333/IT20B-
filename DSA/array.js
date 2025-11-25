class Array{

    constructor(initialData = []) {
        this.data ={};
        this.length = 0;

        //Assign element to index
        for (let i=0; i<initialData.length; i++){
            this.data[i] = initialData[i];
            this.length++;
        }
    }

    traverese(){

        let output = "";

        for (let i =0; i<this.length; i++){
            output += this.data[i] + " ";
        }
        console.log(output);
    }
    insert(index,element){
        // correcting statement // must be false (check if ang code is naay error)

        
        if(index <0 || index > this.length){
            console.log("Invalid Index");
            return;
        }

        //Shifting Condition(right to left)
        for(let i=this.length; i>index; i--){
            this.data[i] = this.data[i-1];
        }

        //After Condition
        this.data[index] = element;
        this.length++;
    }

    delete(index){

        // correcting statement // must be false (check if ang code is naay error)
        if(index <0 || index > this.length){
            console.log("Invalid Index");
            return;
        }

 //Shifting Condition(right to left)
        for(let i= index; i< this.lenght; i++){
            this.data[i] = this.data[i-1];
        }

        //After Condition
        this.data[index] = element;
        this.length--;

        update(index, element){
            // correcting statement // must be false (check if ang code is naay error)
            if(index <0 || index > this.length){
                console.log("Invalid Index");
                return;
            }

        
 //After Condition
        this.data[index] = element;
        }
    search(element){
        //must be true
        for(let i=0; i<this.length; i++){
            if(this.data[i] === element){
                console.log(element +"is not found at index "  + i);
                return i;

            }
        }
        //false
        console.log(element + "is not found");
        return -1;
    }


arr1 = new Array([4,2,23]);

arr1.traverse();
arr1.insert(0,9);
arr1.traverse();

arr1.delete(1);
arr1.traverse();

arr1.update(2,5);
arr1.traverse();

arr1.search(43);
arr1.search(9);
    }
}