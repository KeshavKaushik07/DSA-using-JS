/*dynamic size 
  non contigouse memory
  efficient incertion and deletion 
  squential access only -- // sequential access only because each node only knows address of next node
*/

class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

class SinglyLinkedList {
    constructor() {
        this.head = null;
    }

    getLength() {
        let current = this.head;
        let length = 0;

        while (current) {
            current = current.next;
            length++;
        }

        return length;
    }

    display() {
        let current = this.head;

        if (!current)
            console.log('Empty list');
        else {
            let arr = [];

            while (current) {
                arr.push(current.data);
                current = current.next;
            }

            console.log(arr.join(" -> ") + " -> null");
        }

    }

    insertBg(data) {
        const newNode = new Node(data);

        let current = this.head;
        newNode.next = current;
        this.head = newNode;
    }

    insertEnd(data) {
        const newNode = new Node(data);
        let current = this.head;

        if (current == null)
            this.head = newNode;
        else {
            while (current.next) {
                current = current.next;
            }

            current.next = newNode;
        }
    }

    insertAt(data, where) {
        const newNode = new Node(data);

        let length = this.getLength();
        let current = this.head;

        if (where <= 0) {
            this.insertBg(data);
        } else if (where >= length) {
            this.insertEnd(data);
        } else {
            let index = 0;

            while (index < where - 2) {
                current = current.next;
                index++;
            }
            newNode.next = current.next;
            current.next = newNode;
        }

    }

    deleteBg() {

        if (this.head == null) {
            console.log("List is already Empty");
            return;
        } else {
            this.head = this.head.next;
        }
    }

    deleteEnd() {
        let current = this.head;

        let prev = null;

        if (current == null) {
            console.log("List is already Empty");
            return;
        }else if(current.next == null){
            this.head = null;
        }
         else {

            while (current.next) {
                prev = current;
                current = current.next;
            }

            prev.next = null;
        }

    }

    deleteAt(where) {
        let current = this.head;

        let length = this.getLength();

        if (where <= 0)
            this.deleteBg();
        else if (where >= length)
            this.deleteEnd();
        else {
            let index = 0;

            let prev = null;

            while (index < where - 1) {
                prev = current
                current = current.next;
                index++;
            }

            prev.next = current.next;
        }
    }

    search(item) {
        let current = this.head;

        if (!current) {
            console.log("list is Empty")
            return;
        } else {
            let index = 1;
            while (current) {
                
                if (current.data == item) {
                    console.log(current.data, "Found in list at index : ",index);
                    return;
                }
                index++
                current = current.next;
            }

            console.log(item, "Not Found in list");
        }
    }

    searchRep(item){
        let current = this.head;
        let length = 0

        let indexes = [];
        if (!current) {
            console.log("list is Empty")
            return;
        } else {
            while (current) {
                length++
                if (current.data == item){
                    // console.log(current.data, "Found in list");
                    indexes.push(length);
                }

                current = current.next;
            }

            if(indexes.length == 0)
            {
                console.log(item, "Not Found in list");
            }else{
                return `Found on index : ${indexes}`;
            }

        }
    }

    createList(...rest) {
        rest.forEach(item => this.insertEnd(item));
    }

}

const list = new SinglyLinkedList();
const list2 = new SinglyLinkedList();
const list1 = new SinglyLinkedList();

list1.createList(3,4,5,6,7);
list1.display();
list1.deleteBg();
list1.display();

// list.insertBg(4);
// list.display();
// list.deleteAt(1);
// list.display();

// list.insertEnd(6);
// list.insertAt(5, 1);
// // list.insertAt(2, 0)
// list.insertAt(2, 3)
// list.insertAt(2, 7)
// // list.insertAt(2,5);


// list.display();
// console.log("length : ", list.getLength());

list2.createList(3, 4, 5, 6, 7, 8);
// list2.insertAt(11, 4);
// list2.deleteBg();
// list2.display();
// list2.deleteEnd();
// list2.display();
// list2.deleteAt(3);
// list2.display();
list2.search(7);
// list2.createList(3, 4, 5, 6, 7, 8);
// list2.display();
// console.log(list2.searchRep(6))

