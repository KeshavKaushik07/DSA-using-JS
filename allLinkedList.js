class Node {
    constructor(data) {
        this.prev = null;
        this.data = data;
        this.next = null;
    }
}

class SinglyLinkedList {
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

        this.listLength++;
    }

    insertEnd(data) {
        const newNode = new Node(data);
        let current = this.head;

        if (current == null) {
            this.head = newNode;
            this.listLength++;
        }
        else {
            while (current.next) {
                current = current.next;
            }

            current.next = newNode;
        }

        this.listLength++;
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
        }

    }

    deleteBg() {

        if (this.head == null) {
            console.log("List is already Empty");
            return;
        } else {
            this.head = this.head.next;

            this.listLength--;
        }
    }

    deleteEnd() {
        let current = this.head;

        let prev = null;

        if (current == null) {
            console.log("List is already Empty");
            return;
        } else if (current.next == null) {
            this.head = null;
            this.listLength--;
        }
        else {

            while (current.next) {
                prev = current;
                current = current.next;
            }

            prev.next = null;
            this.listLength--;
        }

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
            this.listLength--;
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
                    console.log(current.data, "Found in list at index : ", index);
                    return;
                }
                index++
                current = current.next;
            }

            console.log(item, "Not Found in list");
        }
    }

    searchRep(item) {
        let current = this.head;
        let length = 0

        let indexes = [];
        if (!current) {
            console.log("list is Empty")
            return;
        } else {
            while (current) {
                length++
                if (current.data == item) {
                    // console.log(current.data, "Found in list");
                    indexes.push(length);
                }

                current = current.next;
            }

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

    searchRep(item) { console.log("banana nii iibe ") }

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

    deleteEnd() {
        if (this.listLength <= 1) {
            this.deleteBg();
        } else {
            this.tail = this.tail.prev;
            this.tail.next.prev = null;
            this.tail.next = null;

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

    displayBackward() {
        let current = this.tail;

        if (this.listLength == 0) {
            console.log("List is Empty");
        } else {

            let arr = [];

            do {
                arr.push(current.data)
                current = current.prev;

            } while (current != this.tail);

            console.log("null <->", arr.join(" <-> "));
            console.log("lenght : ", this.listLength);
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

            if (index.length == 0)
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

    deleteAll() {
        this.head = null;
        this.tail = null;
        this.listLength = 0;
    }
}
