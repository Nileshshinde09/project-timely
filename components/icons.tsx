import { Loader2, type LightbulbIcon as LucideProps, Github, Mail, User, Lock } from "lucide-react"

export const Icons = {
  spinner: Loader2,
  gitHub: Github,
  google: (props: any) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" {...props}>
      <path
        fill="currentColor"
        d="M12 22q-2.05 0-3.875-.788t-3.188-2.15-2.137-3.175T2 12q0-2.075.788-3.887t2.15-3.175 3.175-2.138T12 2q2.075 0 3.887.788t3.175 2.15 2.138 3.175T22 12q0 2.05-.788 3.875t-2.15 3.188-3.175 2.137T12 22Zm0-2q3.35 0 5.675-2.325T20 12q0-3.35-2.325-5.675T12 4Q8.65 4 6.325 6.325T4 12q0 3.35 2.325 5.675T12 20Zm0-8q-.825 0-1.413-.587T10 10q0-.825.588-1.413T12 8q.825 0 1.413.588T14 10q0 .825-.588 1.413T12 12Zm-4 4h8q0-.825-.425-1.5t-1.15-1.075q-.725-.4-1.563-.613T11 12.6q-.75 0-1.475.2t-1.35.6q-.625.4-1.05 1.075T6.825 16H8Z"
      />
    </svg>
  ),
  mail: Mail,
  user: User,
  lock: Lock,
}