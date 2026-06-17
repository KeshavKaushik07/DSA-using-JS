
/*same as singly linked list 
    the only difference is that the last node have the address of first node insted of having null

    feature :-
        it's a circel so the travercel is efficent 
        cuz can start traversal from any node and still able to access all the node
*/

// to optimise insrtion and deletion at begening we can use another Pointer called 
// Tail that always pints to the last node 
class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

class CircularLinkedList {
    constructor() {
        this.head = null;
        this.listLength = 0;
    }

    display() {
        let current = this.head;

        if (!current)
            console.log('Empty list');
        else {
            let arr = [];

            do {
                arr.push(current.data);
                current = current.next;
            } while (current != this.head);

            console.log(arr.join(" -> ") + " -> null");
        }

    }

    insertBg(data) {
        let newNode = new Node(data);

        let current = this.head;

        if (!current) {
            this.head = newNode;
            newNode.next = this.head;
        } else {
            do {
                current = current.next;
            } while (current != this.head);

            current.next = newNode;
            newNode.next = this.head;
            this.head = newNode;
        }

        this.listLength++;
        this.display();
    }

    insertEnd(data) {
        let newNode = new Node(data);

        let current = this.head;

        if (!current) {
            this.head = newNode;
            newNode.next = this.head;
        } else {
            do {
                current = current.next;
            } while (current.next != this.head);//here current at last node 

            current.next = newNode;
            newNode.next = this.head;
        }

        this.listLength++;
        this.display();
    }

    insertAt(data, where) {
        const newNode = new Node(data);

        let length = this.listLength;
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

            this.listLength++;
            this.display();
        }



    }

    deleteBg() {

        let current = this.head;
        if (this.head == null) {
            console.log("List is already Empty");
            return;
        } else if (this.listLength == 1) {
            this.head = null;
        } else {
            while (current.next != this.head) {
                current = current.next;
            }

            current.next = this.head.next; // || this.head = this.head.next
            this.head = current.next; // || current.next = this.head

        }
        this.display();
        this.listLength--;

    }

    deleteEnd() {
        let current = this.head;

        let prev = null;

        if (current == null) {
            console.log("List is already Empty");
            return;
        } else if (current.next == this.head) {
            this.head = null;
        }
        else {

            while (current.next != this.head) {
                prev = current;
                current = current.next;
            }

            prev.next = current.next;

        }
        this.display();
        this.listLength--;

    }

    deleteAt(where) {
        let current = this.head;

        let length = this.listLength;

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
        this.display();
        this.listLength--;
        }

    search(item) {
        if (!this.head) {
            console.log("List is Empty");
            return;
        }

        let current = this.head;
        let index = 1;

        do {
            if (current.data === item) {
                console.log(current.data, "Found at index:", index);
                return;
            }

            current = current.next;
            index++;
        } while (current !== this.head);

        console.log(item, "Not Found in list");
    }

    searchRep(item) {
        let current = this.head;
        let length = 0

        let indexes = [];
        if (!current) {
            console.log("list is Empty")
            return;
        } else {
            do {
                length++
                if (current.data == item) {
                    indexes.push(length);
                }

                current = current.next;
            } while (current != this.head);

            if (indexes.length == 0) {
                console.log(item, "Not Found in list");
            } else {
                return `Found on index : ${indexes}`;
            }

        }
    }

    createList(...rest) {
        rest.forEach(item => this.insertEnd(item));
    }

}

const list = new CircularLinkedList();//multiple element

console.log(list.listLength)
list.insertBg(4);
list.insertBg(5);
console.log(list.listLength)
list.insertEnd(6);

console.log(list.listLength);

list.insertAt(7, 9);
console.log(list.listLength);
list.insertAt(99, 1);
console.log(list.listLength);
list.search(4);
list.search(7);
// list.searchRep(5);

// list.deleteBg();
// list.deleteBg();
// list.deleteEnd();
list.deleteAt(3);

const list1 = new CircularLinkedList();// one element
list1.insertBg(5)
console.log(list1.listLength);
list1.deleteBg();