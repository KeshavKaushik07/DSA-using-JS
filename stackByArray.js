/* stack is data structure thsat stor value or data one after another */

class MyStack{
    constructor(...rest){
        this.stack = [];
        if(rest.length != 0)
        {
            rest.forEach(item => this.push(item));
        }
        console.log("Created")
    }
    size(){
        return this.stack.length;
    }
    is_empty()
    {
        return this.size() == 0;
    }

    display(){
        if(this.is_empty())
        {
            console.log("empty Stack")
            return ;
        }

        console.log("_____");
        for(let i = this.size()-1;i>=0;i--){
            if(i == this.size()-1){
                console.log(`| ${this.stack[i]} | <-- TOP`)
                continue;
            }
            console.log(`| ${this.stack[i]} |`)
        }
        console.log("-----");

    }

    push(item){
        let length = this.stack.push(item);
        console.log(`${item} added to stack`);
        this.display();
        return length;
    }
    pop(){
        if(this.is_empty()){
            console.log("Stack is Empty");
            return;
        }
        
        let item = this.stack.pop();

        this.display();
        return item
    }

    peek(){
        if(this.is_empty()){
            console.log("Stack is Empty");
            return;
        }

        console.log(`Position of TOP is ${this.size()}`);
    }
}

let stack =  new MyStack();

stack.display();
stack.push(4);
stack.push(6);
stack.push(7);
stack.pop()

stack.peek();

let stack2 = new MyStack(4,5,6,7);