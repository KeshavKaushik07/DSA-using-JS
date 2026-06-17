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
            while (current) {
                arr.push(current.data);
                current = current.next;
            }
            console.log(arr.join(" <-> "), "<-> null")
            console.log("length : ", this.listLength);
        }
    }

    insertBg(data) {
        let newNode = new Node(data);
        if (this.listLength == 0) {
            this.head = newNode;
            this.tail = newNode;
        } else {
            newNode.next = this.head;
            this.head.prev = newNode;
            this.head = newNode;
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
            newNode.prev = current;
            current.next = newNode;

            this.listLength++;
            this.display();
        }
    }

    search(item) {
        if (this.listLength == 0) {
            console.log("list is Empty");
        } else {
            let index = 1;
            let current = this.head;
            while (current) {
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

    searchRep(item){ console.log("banana nii iibe ")}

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
                this.head = this.head.next;
                this.head.prev.next = null;
                this.head.prev = null;
            }
            this.listLength--
            this.display();

        }
    }

    deleteEnd(){
        if(this.listLength <=1 ){
            this.deleteBg();
        }else{
            this.tail = this.tail.prev;
                this.tail.next.prev = null;
                this.tail.next= null;

                this.listLength--
            this.display();
        }
    }

    deleteAt(where){
        if(where <= 1)
            this.deleteBg();
        else if(where >= this.listLength)
            this.deleteEnd();
        else{
            let current = this.head;
            let index = 1;

            while(index < where){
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
}

const list1 = new DoublyLinkedList();

list1.display();
// list1.insertEnd(3);
// list1.insertBg(4);
// list1.insertBg(5);
// list1.insertEnd(2);

// list1.insertAt(5,-3);
// list1.insertAt(2,99);
// list1.insertAt(3,1);
// list1.insertAt(4,3);
list1.createList(2, 3, 4, 5, 6, 7, 8, 9);
list1.insertAt(11, 1);
list1.search(4);
list1.deleteBg();
// list1.deleteBg();
list1.deleteEnd();
list1.deleteAt(5);


// let list2 = new DoublyLinkedList();
// list2.createList(1);
// list2.insertAt(99, 2);
// list2.deleteBg();
// list2.deleteBg();
// list2.deleteEnd();
// list2.deleteEnd();
// list2.insertAt(999, 2);
