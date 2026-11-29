import java.util.Collections;
import java.util.List;
import java.util.ArrayList;
import java.util.Scanner;

public class Quiz {
    private List<Question> questions;
    private int score;

    public Quiz() {
        questions = new ArrayList<>();
        score = 0;
    }

    public void addQuestion(Question question) {
        questions.add(question);
    }

    public void startQuiz(Scanner scanner) {
        score = 0;
        Collections.shuffle(questions);

        System.out.println("\n==================================");
        System.out.println("       WELCOME TO JAVA QUIZ");
        System.out.println("==================================");

        int questionNumber = 1;
        char[] labels = {'A', 'B', 'C', 'D'};

        for (Question question : questions) {
            System.out.println("\nQuestion " + questionNumber + ":");
            System.out.println(question.getQuestionText());

            for (char option : labels) {
                if (question.getOptions().containsKey(option)) {
                    System.out.println(option + ". " + question.getOptions().get(option));
                }
            }

            char answer;
            while (true) {
                System.out.print("Enter your answer (A/B/C/D): ");
                String input = scanner.nextLine().trim().toUpperCase();

                if (input.length() == 1 &&
                    question.getOptions().containsKey(input.charAt(0))) {
                    answer = input.charAt(0);
                    break;
                } else {
                    System.out.println("Invalid choice! Try again.");
                }
            }

            if (question.isCorrect(answer)) {
                System.out.println("Correct Answer!");
                score++;
            } else {
                System.out.println("Wrong Answer!");
            }

            questionNumber++;
        }

        displayResult();
    }

    private void displayResult() {
        System.out.println("\n==================================");
        System.out.println("          QUIZ RESULT");
        System.out.println("==================================");

        System.out.println("Total Questions: " + questions.size());
        System.out.println("Correct Answers: " + score);
        System.out.println("Wrong Answers: " + (questions.size() - score));

        double percentage = (score * 100.0) / questions.size();
        System.out.printf("Percentage: %.2f%%\n", percentage);

        if (percentage >= 80) {
            System.out.println("Performance: Excellent!");
        } else if (percentage >= 50) {
            System.out.println("Performance: Good!");
        } else {
            System.out.println("Performance: Keep Practicing!");
        }

        System.out.println("==================================");
        System.out.println("       THANK YOU FOR PLAYING!");
    }
}
