// Icons the owner can choose from in the editor.
import {
  AlertTriangle, Award, BarChart3, Briefcase, Building2, Calendar, CheckCircle2, Clock, Compass, Cpu,
  Globe, GraduationCap, Handshake, HeartHandshake, Lightbulb, Lock, Megaphone, MessageCircle, RefreshCw,
  Scale, Server, Shield, Star, Target, TrendingUp, Users, Zap, type LucideIcon,
} from 'lucide-react';

export const ICONS: Record<string, LucideIcon> = {
  users: Users, shield: Shield, message: MessageCircle, cpu: Cpu, target: Target, award: Award,
  trending: TrendingUp, server: Server, refresh: RefreshCw, alert: AlertTriangle, calendar: Calendar,
  zap: Zap, clock: Clock, check: CheckCircle2, star: Star, briefcase: Briefcase, building: Building2,
  chart: BarChart3, compass: Compass, globe: Globe, graduation: GraduationCap, handshake: Handshake,
  care: HeartHandshake, idea: Lightbulb, lock: Lock, megaphone: Megaphone, scale: Scale,
};
