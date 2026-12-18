import { SmokeBackground } from "../UI/spooky-smoke-animation";

interface SmokeBackgroundWrapperProps {
  className?: string;
  opacity?: number;
}

const Default = ({ className, opacity }: SmokeBackgroundWrapperProps) => {
  return <SmokeBackground className={className} opacity={opacity} />;
};

const Customized = ({ className, opacity }: SmokeBackgroundWrapperProps) => {
  return <SmokeBackground smokeColor="#FF0000" opacity={opacity} className={className} />;
};

export { Default, Customized };
export default Customized;