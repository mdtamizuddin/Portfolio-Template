import { Schema, models, model } from "mongoose";

const ProjectSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    description: String,
    tags: [String],
    thumbnail: String,
    images: [String],
    technologies: [String],
    features: [String],
    github: String,
    demo: String,
  },
  { timestamps: true }
);

const PostSchema = new Schema(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    excerpt: String,
    date: { type: Date, default: Date.now },
    cover: String,
    content: String,
  },
  { timestamps: true }
);

const SettingsSchema = new Schema(
  {
    _id: { type: String, default: "default" },
    hero: {
      title: String,
      subtitle: String,
      avatar: String,
      ctas: [{ label: String, href: String }],
    },
    about: { bio: String, resumeUrl: String },
    skills: [
      {
        title: String,
        items: [{ icon: String, name: String }],
      },
    ],
    services: [{ icon: String, title: String, desc: String }],
    testimonials: [{ quote: String, name: String, role: String }],
    contact: { location: String, links: [{ label: String, href: String }] },
  },
  { timestamps: true }
);

export const Project = models.Project || model("Project", ProjectSchema);
export const Post = models.Post || model("Post", PostSchema);
export const Settings = models.Settings || model("Settings", SettingsSchema);


