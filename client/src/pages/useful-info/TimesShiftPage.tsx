import { motion } from "framer-motion";
import { Clock } from "lucide-react";

export default function TimeshiftPage() {
  return (
    <main className="pt-28 min-h-[60vh] flex items-center bg-[hsl(210,20%,98%)]">
      <div className="max-w-4xl mx-auto px-4 text-center py-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center justify-center w-20 h-20 bg-[hsl(182,65%,35%)]/10 rounded-full mb-6">
            <Clock size={36} className="text-[hsl(182,65%,35%)]" />
          </div>
          <h1 className="text-4xl font-bold text-[hsl(215,35%,14%)] mb-4">
            Timeshift
          </h1>
          <p className="text-xl text-gray-500 mb-2">Coming Soon</p>
          <p className="text-gray-400 max-w-md mx-auto">
            Our Timeshift service is currently under development. Please check
            back soon or contact us for more information.
          </p>
        </motion.div>
      </div>
    </main>
  );
}
