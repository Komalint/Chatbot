import { motion } from "framer-motion";

interface SuggestedQuestionsProps {
  questions: string[];
  onSelect: (question: string) => void;
}

const SuggestedQuestions = ({ questions, onSelect }: SuggestedQuestionsProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="flex flex-wrap gap-2 mb-4"
    >
      {questions.map((question, index) => (
        <motion.button
          key={question}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 + index * 0.1 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onSelect(question)}
          className="px-3 py-2 text-sm bg-accent text-accent-foreground rounded-full border border-border/50 hover:border-primary/30 hover:bg-accent/80 transition-all duration-200"
        >
          {question}
        </motion.button>
      ))}
    </motion.div>
  );
};

export default SuggestedQuestions;
