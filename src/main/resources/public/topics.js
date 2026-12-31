const w3 = {
    "Output": "java/java_output.asp",
    "Comments": "java/java_comments.asp",
    "Variables": "java/java_variables.asp",
    "Changing a value": "java/java_variables.asp",
    "Copying an int": "java/java_variables.asp",
    "Data types": "java/java_data_types.asp",
    "Operators": "java/java_operators.asp",
    "Casting": "java/java_type_casting.asp",
    "Strings": "java/java_strings.asp",
    "User input": "java/java_user_input.asp",
    "If and else": "java/java_conditions.asp",
    "Switch": "java/java_switch.asp",
    "While loops": "java/java_while_loop.asp",
    "For loops": "java/java_for_loop.asp",
    "Arrays": "java/java_arrays.asp",
    "2D arrays": "java/java_arrays_multi.asp",
    "Methods": "java/java_methods.asp",
    "Parameters and return": "java/java_methods_return.asp",
    "Overloading": "java/java_methods_overloading.asp",
    "Scope": "java/java_scope.asp",
    "Classes and objects": "java/java_classes.asp",
    "Constructors": "java/java_constructors.asp",
    "References": "java/java_classes.asp",
    "Static": "java/java_static.asp",
    "Files": "java/java_files.asp",
    "Encapsulation": "java/java_encapsulation.asp",
    "Inheritance": "java/java_inheritance.asp",
    "Overriding": "java/java_annotations.asp",
    "Polymorphism": "java/java_polymorphism.asp",
    "Abstract classes": "java/java_abstract.asp",
    "Interfaces": "java/java_interface.asp",
    "Exceptions": "java/java_try_catch.asp",
    "Generics": "java/java_generics.asp",
    "ArrayList": "java/java_arraylist.asp",
    "Linked lists": "java/java_linkedlist.asp",
    "Stacks": "dsa/dsa_data_stacks.php",
    "Queues": "dsa/dsa_data_queues.php",
    "Sets and maps": "java/java_hashmap.asp",
    "Recursion": "java/java_recursion.asp",
    "Searching": "dsa/dsa_algo_binarysearch.php",
    "Sorting": "dsa/dsa_algo_bubblesort.php",
    "Big O": "dsa/dsa_timecomplexity_theory.php",
};

const sections = [
    {
        name: "Syntax",
        topics: [
            { name: "Output", course: 142, about: "Print text to the screen.", code: 'System.out.println("Hello!");' },
            { name: "Comments", course: 142, about: "Notes in your code that Java ignores.", code: "// This line does nothing" },
            { name: "Variables", course: 142, about: "Store a value under a name.", code: "int age = 5;", level: 1 },
            { name: "Changing a value", course: 142, about: "A new value replaces the old one.", code: "int age = 5;\nage = 6;", level: 6 },
            { name: "Copying an int", course: 142, about: "The copy keeps its own value.", code: "int x = 5;\nint y = x;\nx = 9;", level: 7 },
            { name: "Data types", course: 142, about: "The kind of value a variable can hold.", code: "int count = 3;\ndouble price = 9.99;\nchar grade = 'A';\nboolean done = false;" },
            { name: "Operators", course: 142, about: "Do maths and compare values.", code: "int left = 7 % 3;\nboolean big = left > 5;" },
            { name: "Casting", course: 142, about: "Turn one number type into another.", code: "int whole = (int) 9.99;" },
            { name: "Strings", course: 142, about: "Work with text.", code: 'String name = "Rex";\nint size = name.length();', level: 4 },
            { name: "User input", course: 142, about: "Read what someone types.", code: "Scanner input = new Scanner(System.in);\nint age = input.nextInt();" },
            { name: "If and else", course: 142, about: "Choose which code runs.", code: 'if (age >= 18) {\n    System.out.println("Adult");\n} else {\n    System.out.println("Minor");\n}' },
            { name: "Switch", course: 142, about: "Choose between many exact values.", code: 'switch (day) {\n    case 1: System.out.println("Mon"); break;\n    default: System.out.println("Other");\n}' },
            { name: "While loops", course: 142, about: "Repeat while something is true.", code: "while (count > 0) {\n    count--;\n}" },
            { name: "For loops", course: 142, about: "Repeat a set number of times.", code: "for (int i = 0; i < 3; i++) {\n    System.out.println(i);\n}" },
            { name: "Arrays", course: 142, about: "Hold many values of one type.", code: "int[] scores = {90, 85, 77};\nint first = scores[0];" },
            { name: "2D arrays", course: 142, about: "An array of arrays, like a grid.", code: "int[][] grid = new int[3][4];\ngrid[0][2] = 5;" },
        ],
    },
    {
        name: "Classes and methods",
        topics: [
            { name: "Methods", course: 142, about: "Name a block of code so you can reuse it.", code: 'static void greet() {\n    System.out.println("Hi!");\n}' },
            { name: "Parameters and return", course: 142, about: "Send values in and get one back.", code: "static int add(int a, int b) {\n    return a + b;\n}" },
            { name: "Overloading", course: 142, about: "Same method name, different parameters.", code: "static int twice(int n) { return n * 2; }\nstatic double twice(double n) { return n * 2; }" },
            { name: "Scope", course: 142, about: "Where in the code a variable can be used.", code: "for (int i = 0; i < 3; i++) {\n    int temp = i * 2;\n}\n// temp does not exist here" },
            { name: "Classes and objects", course: 142, about: "A class is the plan. An object is one made from it.", code: 'Dog a = new Dog("Rex");', level: 2 },
            { name: "Constructors", course: 142, about: "Set up a new object.", code: "public Dog(String name) {\n    this.name = name;\n}", level: 5 },
            { name: "References", course: 142, about: "Two variables can point to the same object.", code: 'Dog b = a;\nb.name = "Max";', level: 3 },
            { name: "null", course: 142, about: "A variable that points to nothing.", code: 'Dog a = new Dog("Rex");\na = null;', level: 8 },
            { name: "Static", course: 142, about: "Belongs to the class, not to one object.", code: "static int dogsMade = 0;" },
            { name: "Files", course: 142, about: "Read from and write to files.", code: 'Scanner file = new Scanner(new File("data.txt"));\nString line = file.nextLine();' },
        ],
    },
    {
        name: "OOP",
        topics: [
            { name: "Encapsulation", course: 143, about: "Keep fields private and control how they change.", code: "private String name;\n\npublic String getName() {\n    return name;\n}" },
            { name: "Inheritance", course: 143, about: "Build a class on top of another one.", code: "class Dog extends Animal { }" },
            { name: "Overriding", course: 143, about: "Replace a method you inherited.", code: '@Override\npublic String sound() {\n    return "Woof";\n}' },
            { name: "Polymorphism", course: 143, about: "One type, many behaviours.", code: "Animal pet = new Dog();\npet.sound();" },
            { name: "Abstract classes", course: 143, about: "A class that is only meant to be extended.", code: "abstract class Shape {\n    abstract double area();\n}" },
            { name: "Interfaces", course: 143, about: "A list of methods a class promises to have.", code: "interface Playable {\n    void play();\n}" },
            { name: "equals and toString", course: 143, about: "Compare objects and turn them into text.", code: "@Override\npublic String toString() {\n    return name;\n}" },
            { name: "Exceptions", course: 143, about: "Handle errors without crashing.", code: 'try {\n    int n = Integer.parseInt("abc");\n} catch (NumberFormatException e) {\n    System.out.println("Not a number");\n}' },
            { name: "Generics", course: 143, about: "Write one class that works with any type.", code: "class Box<T> {\n    T item;\n}" },
        ],
    },
    {
        name: "Data structures",
        topics: [
            { name: "ArrayList", course: 143, about: "A list that can grow.", code: 'List<String> names = new ArrayList<>();\nnames.add("Rex");' },
            { name: "Linked lists", course: 143, about: "Nodes that each point to the next one.", code: "class Node {\n    int data;\n    Node next;\n}" },
            { name: "Stacks", course: 143, about: "Last in, first out.", code: "Deque<Integer> stack = new ArrayDeque<>();\nstack.push(1);\nint top = stack.pop();" },
            { name: "Queues", course: 143, about: "First in, first out.", code: "Queue<Integer> line = new LinkedList<>();\nline.add(1);\nint next = line.remove();" },
            { name: "Sets and maps", course: 143, about: "Unique values, and values you look up by key.", code: 'Map<String, Integer> ages = new HashMap<>();\nages.put("Rex", 5);' },
            { name: "Recursion", course: 143, about: "A method that calls itself.", code: "static int factorial(int n) {\n    if (n <= 1) return 1;\n    return n * factorial(n - 1);\n}" },
            { name: "Searching", course: 143, about: "Find a value in a list.", code: "int[] sorted = {1, 3, 5};\nint index = Arrays.binarySearch(sorted, 3);" },
            { name: "Sorting", course: 143, about: "Put values in order.", code: "int[] numbers = {3, 1, 2};\nArrays.sort(numbers);" },
            { name: "Big O", course: 143, about: "How the work grows as the data grows.", code: "// One loop over n items: O(n)\n// A loop inside a loop: O(n * n)" },
        ],
    },
];

function make(tag, text, className) {
    const element = document.createElement(tag);
    if (text) element.textContent = text;
    if (className) element.className = className;
    return element;
}

function makeTopic(topic) {
    const box = make("details");
    const title = make("summary", topic.name);
    title.append(make("span", `TCSS ${topic.course}`, "course"));
    box.append(title, make("p", topic.about), make("pre", topic.code));

    if (topic.level) {
        title.append(make("span", "Try it", "try"));
        const link = make("a", "Try it in the lab", "button");
        link.href = `/lab.html?level=${topic.level}`;
        box.append(link);
    }
    if (w3[topic.name]) {
        const more = make("p", "If you want more information: ");
        const site = make("a", topic.name + " on W3Schools");
        site.href = "https://www.w3schools.com/" + w3[topic.name];
        site.target = "_blank";
        more.append(site);
        box.append(more);
    }
    return box;
}

sections.forEach((section, index) => {
    const id = `section-${index + 1}`;

    const heading = make("h3", section.name);
    heading.id = id;
    document.getElementById("topics").append(heading, ...section.topics.map(makeTopic));

    const link = make("a", section.name);
    link.href = `#${id}`;
    link.append(make("span", String(section.topics.length)));
    document.getElementById("menu").append(link);
    const panel = document.getElementById("panel");

    document.getElementById("openMenu").onclick = () => panel.showModal();
    document.getElementById("closeMenu").onclick = () => panel.close();
    document.getElementById("menu").onclick = () => panel.close();

    panel.onclick = (event) => {
        if (event.target === panel) panel.close();
    };
});