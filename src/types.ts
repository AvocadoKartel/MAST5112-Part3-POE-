export type CourseType = "Starter" | "Main" | "Dessert";

export interface Meal {
  id: number;
  name: string;
  price: number;
  course: CourseType;
}