import { motion } from "framer-motion";
import {
  Truck, GraduationCap, Factory, ShoppingCart,
  Users, HeartPulse, Landmark, Megaphone,
  Monitor, Leaf,
} from "lucide-react";

const industries = [
  { name: "Logistics & Supply Chain", icon: Truck },
  { name: "Education & EdTech", icon: GraduationCap },
  { name: "Manufacturing", icon: Factory },
  { name: "Retail & E-Commerce", icon: ShoppingCart },
  { name: "HR & Talent Management", icon: Users },
  { name: "Healthcare & Pharma", icon: HeartPulse },
  { name: "Finance & Banking", icon: Landmark },
  { name: "Marketing & Sales", icon: Megaphone },
  { name: "IT & Digital Transformation", icon: Monitor },
  { name: "Sustainability & NGO", icon: Leaf },
];

const IndustriesSection = () => {
  return (
    <section className="section-spacing bg-background">
      <div className="content-container">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="heading-lg text-center text-foreground mb-14"
        >
          10 Industries Covered
        </motion.h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 sm:gap-5 lg:gap-6 max-w-[1200px] mx-auto">
          {industries.map((industry, i) => (
            <motion.div
              key={industry.name}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: i * 0.04 }}
              className="group flex flex-col items-center text-center p-4 sm:p-5 lg:p-6 border border-border hover:border-primary/20 transition-colors cursor-default rounded-sm"
            >
              <industry.icon className="w-7 h-7 sm:w-8 sm:h-8 text-muted-foreground group-hover:text-primary transition-colors mb-2.5" strokeWidth={1.5} />
              <p className="text-[10px] sm:text-xs font-semibold uppercase tracking-wide text-foreground leading-tight">{industry.name}</p>
              <p className="text-[9px] sm:text-[10px] text-primary opacity-0 group-hover:opacity-100 transition-opacity mt-1">5 problems covered</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default IndustriesSection;
