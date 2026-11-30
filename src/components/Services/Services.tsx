import { useState } from "react";
import "./Services.scss";
import ServiceItem from "../ServiceItem/ServiceItem";
import ServiceDetails from "../ServiceDetails/ServiceDetails";
import { services, type ServiceId } from "../../data/services";

const Services = () => {
  const [selectedId, setSelectedId] = useState<ServiceId>(services[0].id);
  const selectedService =
    services.find((s) => s.id === selectedId) ?? services[0];

  return (
    <section className="section section-services">
      <div className="wrapper">
        <div className="item-list">
          {services.map((service) => (
            <ServiceItem
              key={service.id}
              service={service}
              onClick={() => setSelectedId(service.id)}
              isSelected={service.id === selectedId}
            />
          ))}
        </div>
        <ServiceDetails key={selectedService.id} service={selectedService} />
      </div>
    </section>
  );
};

export default Services;
