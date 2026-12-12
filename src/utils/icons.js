import {
  Code2, Sigma, FlaskConical, PenTool, Briefcase, Cpu, Atom, Coffee, Terminal, Network,
  Grid3x3, Orbit, Dna, Layers, Rocket, Target, Cloud, ShieldCheck, Monitor, Compass, Map,
  BookOpen, Trophy, Flame, Award, Star, Bookmark, StickyNote, Zap, GraduationCap,
} from 'lucide-react'

const map = {
  Code2, Sigma, FlaskConical, PenTool, Briefcase, Cpu, Atom, Coffee, Terminal, Network,
  Grid3x3, Orbit, Dna, Layers, Rocket, Target, Cloud, ShieldCheck, Monitor, Compass, Map,
  BookOpen, Trophy, Flame, Award, Star, Bookmark, StickyNote, Zap, GraduationCap,
}

export const getIcon = (name) => map[name] ?? BookOpen
