import java.util.HashMap;
import java.util.Map;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner scanner = new Scanner(System.in);
        Quiz quiz = new Quiz();

        quiz.addQuestion(createQuestion(
            "Which language is known as platform independent?",
            new String[]{"C", "Java", "Python", "C++"}, 'B'));

        quiz.addQuestion(createQuestion(
            "Which collection allows duplicate elements?",
            new String[]{"Set", "ArrayList", "TreeSet", "None of these"}, 'B'));

        quiz.addQuestion(createQuestion(
            "Which method is used to find the size of an ArrayList?",
            new String[]{"length()", "count()", "size()", "getSize()"}, 'C'));

        quiz.addQuestion(createQuestion(
            "Which interface is the root of the Collection hierarchy?",
            new String[]{"List", "Set", "Collection", "Map"}, 'C'));

        quiz.addQuestion(createQuestion(
            "Which class stores key-value pairs?",
            new String[]{"ArrayList", "HashMap", "LinkedList", "Stack"}, 'B'));

        quiz.startQuiz(scanner);
        scanner.close();
    }

    private static Question createQuestion(String text, String[] choices,
                                            char correctAnswer) {
        Map<Character, String> options = new HashMap<>();
        char[] labels = {'A', 'B', 'C', 'D'};

        for (int i = 0; i < choices.length; i++) {
            options.put(labels[i], choices[i]);
        }

        return new Question(text, options, correctAnswer);
    }
}
