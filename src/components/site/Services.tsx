import { useState } from "react";
import { ArrowRight, ChevronDown } from "lucide-react";
import { byName } from "@/data/network";
import { services } from "@/data/services";
import { addToEnquiry } from "@/lib/enquiry";
import type { OpenLink } from "@/lib/openLink";
import { cn } from "@/lib/utils";
import { ProjectPicture } from "./ProjectPicture";

/** What a client can ask for, each with three working projects that show it. */
export function Services({ link }: { link: OpenLink }) {
  const [active, setActive] = useState<string | null>(services[0]!.id);
  return (
    <section id="services" className="services" aria-labelledby="services-title">
      <div className="wrap">
        <h2 id="services-title">What I can do for you</h2>
        <ul>
          {services.map((service) => {
            const open = service.id === active;
            return (
              <li key={service.id} data-open={open}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={"service-" + service.id}
                    onClick={() => setActive(open ? null : service.id)}
                  >
                    {service.title}
                    <ChevronDown size={22} aria-hidden="true" />
                  </button>
                </h3>
                <div id={"service-" + service.id} className="service-body" hidden={!open}>
                  <div>
                    <p>{service.text}</p>
                    <a
                      className="btn hot"
                      href="#contact"
                      onClick={() => addToEnquiry({ problem: service.ask })}
                    >
                      Ask for this <ArrowRight size={17} />
                    </a>
                  </div>
                  <ul className="proof">
                    {service.proof.map((name, i) => {
                      const item = byName(name);
                      return (
                        <li key={name} className={cn(i === 0 && "proof-first")}>
                          <a {...link(item)}>
                            <ProjectPicture
                              item={item}
                              decorative
                              sizes={
                                i === 0
                                  ? "(max-width: 740px) 90vw, 480px"
                                  : "(max-width: 740px) 44vw, 240px"
                              }
                            />
                            <b>{item.name}</b>
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
