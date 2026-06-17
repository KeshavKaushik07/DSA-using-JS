class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

class MYStackByList {
    constructor() {
        this.top = null;
        this.length = 0;

        console.log("Created");
    }

    is_empty() {
        return this.length == 0;
    }

    display() {
        if (this.is_empty()) {
            console.log("Empty Stack !");
            return;
        }

        let current = this.top;
        console.log("_____");
        let first = 1
        while (current) {
            if (first == 1) {
                console.log(`| ${current.data} | <-- TOP`)
            } else {

                console.log(`| ${current.data} |`)
            }
            current = current.next;
            first++;
        }
        console.log("-----");
    }

    push(item) {
        let newNode = new Node(item);
        if (this.is_empty()) {
            this.top = newNode;
        } else {
            newNode.next = this.top;
            this.top = newNode;
        }
        this.length++;
        this.display();
    }

    pop() {
        if (this.is_empty()) {
            console.log("Nothing to Delete")
        } else {
            let current = this.top;
            this.top = current.next;
            current.next = null;

            this.display();
            this.length--;
            return current.data;
        }
    }

    peek() {
        console.log(`Position of TOP : ${this.length}`)
    }

}

// let stack = new MYStackByList();
// stack.display();
// stack.push(4);
// stack.push(5);
// stack.push(6);

// stack.pop();

// stack.peek();



let str = "{{[()]}}}"


var isValid = function (s) {
    obj = {
        ")": "(",
        "]": "[",
        "}": "{"
    }

    let opens = ["(", "[", "{"];

    let stack = [];

    for (let i = 0; i < s.length; i++) {
        if (opens.includes(s[i])) {
            console.log(s[i])
            stack.push(s[i]);
        } else {
            if (stack.length > 0) {
                console.log(s[i])
                let x = stack.pop();
                let y = obj[s[i]];

                console.log(x, y)
                if (x != y) {
                    console.log("x != y")
                    return false;
                }
            } else {
                console.log("x == y")
                return false;
            }
        }
    }

    if(stack.length > 0){
        console.log("stack isn't empty");
        return false
    }else{
        console.log("every thing's fine")
        return true;
    }

};

console.log(isValid(str))

var lengthOfLastWord = function(s) {
    let str = s.trim()
    let data = str.split(" ");
console.log(data);
let pop = data.pop();
console.log(pop)

    return pop.length;
};

console.log(lengthOfLastWord("   fly me   to   the moon  "));