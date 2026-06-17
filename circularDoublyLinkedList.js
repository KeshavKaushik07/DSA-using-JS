/* doubly list :- is a double sided list in which we can move forward and backward also
  */

class Node {
    constructor(data) {
        this.prev = null;
        this.data = data;
        this.next = null;
    }
}

class DoublyLinkedList {
    constructor() {
        this.head = null;
        this.listLength = 0;
        this.tail = null;
    }

    display() {
        let current = this.head;

        if (this.listLength == 0) {
            console.log("List is Empty");
        } else {

            let arr = [];

            do {
                arr.push(current.data);
                current = current.next;
            } while (current != this.head);

            console.log(arr.join(" <-> "), "<-> null")
            console.log("length : ", this.listLength);
        }
    }

    displayBackward(){
        let current = this.tail;

        if (this.listLength == 0) {
            console.log("List is Empty");
        } else {

             let arr = [];

             do
             {
                arr.push(current.data)
                current = current.prev;

             }while(current != this.tail);

             console.log("null <->",arr.join(" <-> "));
             console.log("lenght : ",this.listLength);
        }
    }

    insertBg(data) {
        let newNode = new Node(data);

        if (this.listLength == 0) {

            this.head = newNode;
            this.tail = newNode;
            newNode.next = newNode;
            newNode.prev = newNode

        } else {

            newNode.next = this.head;
            this.head.prev = newNode;
            this.head = newNode;
            newNode.prev = this.tail;
            this.tail.next = this.head;

        }

        this.listLength++;
        this.display();
    }

    insertEnd(data) {
        let newNode = new Node(data);

        if (this.listLength == 0) {

            this.insertBg(data);

        } else {

            this.tail.next = newNode;
            newNode.prev = this.tail;
            this.tail = newNode;
            newNode.next = this.head;
            this.head.prev = newNode;
            this.listLength++;
            this.display();

        }

    }

    insertAt(data, where) {
        if (where <= 1)
            this.insertBg(data);
        else if (where > this.listLength)
            this.insertEnd(data);
        else {

            let newNode = new Node(data);
            let index = 0;
            let current = this.head;
            while (index < where - 2) {
                current = current.next;
                index++;
            }
            newNode.next = current.next;
            current.next.prev = newNode;
            current.next = newNode;
            newNode.prev = current;

            this.listLength++;
            this.display();
        }
    }

    search(item) {
        if (this.listLength == 0) {
            console.log("list is Empty !");
        } else {
            let index = 1;
            let current = this.head;
            while (index <= this.listLength) {
                if (current.data == item) {
                    console.log(`${current.data} found at index : ${index}`);
                    return;
                }
                current = current.next;
                index++;
            }
            console.log(item, "Not Found");
        }
    }

    searchRep(item) {
        if (this.listLength == 0) {
            console.log("list is Empty !");
        } else {
            let length = 1;

            const index = [];

            let current = this.head;

            while (length <= this.listLength) {
                if (current.data == item) {
                    index.push(length);
                }
                current = current.next;
                length++;
            }
            
            if(index.length == 0)
                console.log(item, "Not Found");
            else
                console.log(`${item} found on indexes : ${index}`);
        }
    }

    deleteBg() {
        if (this.listLength == 0)
            console.log("Nothing to delete from Empty List");
        else {
            // this.head.next.prev = null;
            // this.head.next = null;
            if (this.listLength == 1) {

                this.head = null;
                this.tail = null;

            } else {
                this.tail.next = this.head.next;
                this.head.next.prev = this.tail;
                this.head = this.head.next;

            }

            this.listLength--
            this.display();

        }
    }

    deleteEnd() {
        if (this.listLength <= 1) {

            this.deleteBg();

        } else {

            this.tail.prev.next = this.tail.next;
            this.tail.next.prev = this.tail.prev;
            this.tail = this.tail.prev;

            this.listLength--
            this.display();
        }
    }

    deleteAt(where) {
        if (where <= 1)
            this.deleteBg();
        else if (where >= this.listLength)
            this.deleteEnd();
        else {
            let current = this.head;
            let index = 1;

            while (index < where) {
                current = current.next;
                index++;
            }

            current.prev.next = current.next;
            current.next.prev = current.prev;
            current.prev = null;
            current.next = null;

            this.listLength--;
            this.display();
        }
    }

    createList(...rest) {
        rest.forEach(item => this.insertEnd(item));

    }

    deleteAll(){
        this.head = null;
        this.tail = null;
        this.listLength = 0;
    }
}

const list1 = new DoublyLinkedList();

list1.display();
list1.createList(1,4,1,2,3,4,5,6,3,4,5,6,4,3,5,5,53);

// let list2 = new DoublyLinkedList();
// list2.createList(1,2,3,4,5,6,7);

function middleElement(obj){
    let n = obj.listLength;
    let current = obj.head;
    let index = 1;
    
    if(n%2 == 0){
        while(index != Math.floor(n/2+1)){
            current = current.next;
            index++;
            }
    }else{
        while( index != Math.ceil(n/2)){
            current = current.next;
            index++;
            }
    }
    console.log("middle node data",current.data);

}

// middleElement(list1);
// middleElement(list2);

// let n = k = h = 45;

// console.log(n,k,h);

// for(let i = 0;i<10;i++){
//     console.log(i);
// }

function deleteFirstOccurrence(obj,item){ 
    let current = obj.head;
     
    while(true){
        if(current.data == item)
            break;
        else
            current = current.next;

        if(current == obj.head)
            break;
    }

    if(current == obj.head)
        obj.deleteBg();
    else if(current.next == obj.head)
        obj.deleteEnd();
    else{
        current.prev.next = current.next;
        current.next.prev = current.prev;
        current.next = null;
        current.prev = null;

        obj.listLength--;
        obj.display();
    }
}

// deleteFirstOccurrence(list1,55);
