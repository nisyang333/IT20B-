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

}

//

arr1 = new Array([4,2,23]);

arr1.traverse();