import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { skillCategories } from '@/lib/data.tsx';

export default function Skills() {
  return (
    <section id="skills" className="bg-secondary">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-headline">
          My Capabilities
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category) => (
            <Card key={category.title} className="flex flex-col">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 flex items-center justify-center rounded-lg bg-primary/10 text-primary">
                     <category.icon className="w-6 h-6" />
                  </div>
                  <CardTitle className="text-2xl">{category.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription>{category.description}</CardDescription>
                <ul className="mt-4 space-y-2">
                  {category.skills.map((skill) => (
                    <li key={skill} className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                      <span className="font-medium">{skill}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
