
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LinkedInProfile } from "@/services/linkedin";
import { MapPin, Mail, Briefcase } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProfileCardProps {
  profile: LinkedInProfile;
  className?: string;
}

const ProfileCard = ({ profile, className }: ProfileCardProps) => {
  return (
    <Card className={cn("w-full overflow-hidden border rounded-xl shadow-sm hover-lift", className)}>
      <CardHeader className="relative p-0">
        {/* Cover background - subtle gradient */}
        <div className="h-32 bg-gradient-to-r from-secondary/50 to-secondary"></div>
        
        {/* Profile picture */}
        <div className="absolute -bottom-16 left-6">
          <div className="relative h-32 w-32 rounded-full border-4 border-background overflow-hidden shadow-md">
            {profile.profilePicture ? (
              <img 
                src={profile.profilePicture} 
                alt={`${profile.firstName} ${profile.lastName}`}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-muted text-2xl font-medium text-muted-foreground">
                {profile.firstName?.charAt(0)}{profile.lastName?.charAt(0)}
              </div>
            )}
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="pt-20 pb-6 px-6">
        <div className="space-y-4">
          <div>
            <h3 className="text-2xl font-semibold">
              {profile.firstName} {profile.lastName}
            </h3>
            {profile.headline && (
              <p className="text-muted-foreground mt-1">{profile.headline}</p>
            )}
          </div>
          
          <div className="flex flex-col space-y-2 text-sm">
            {profile.location?.city && (
              <div className="flex items-center">
                <MapPin className="mr-2 h-4 w-4 text-muted-foreground" />
                <span>{profile.location.city}, {profile.location.country}</span>
              </div>
            )}
            
            {profile.email && (
              <div className="flex items-center">
                <Mail className="mr-2 h-4 w-4 text-muted-foreground" />
                <span>{profile.email}</span>
              </div>
            )}
            
            {profile.industry && (
              <div className="flex items-center">
                <Briefcase className="mr-2 h-4 w-4 text-muted-foreground" />
                <span>{profile.industry}</span>
              </div>
            )}
          </div>
          
          {profile.summary && (
            <div className="mt-4">
              <p className="text-sm text-muted-foreground">{profile.summary}</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default ProfileCard;
