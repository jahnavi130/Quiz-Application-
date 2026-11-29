import java.util.Map;

public class Question {
    private String questionText;
    private Map<Character, String> options;
    private char correctAnswer;

    public Question(String questionText, Map<Character, String> options,
                    char correctAnswer) {
        this.questionText = questionText;
        this.options = options;
        this.correctAnswer = Character.toUpperCase(correctAnswer);
    }

    public String getQuestionText() {
        return questionText;
    }

    public Map<Character, String> getOptions() {
        return options;
    }

    public boolean isCorrect(char answer) {
        return Character.toUpperCase(answer) == correctAnswer;
    }
}
