import React from "react";
import ServicesHero from "../Component/Servicase/ServicesHero";
import ServicesList from "../Component/Servicase/ServicesList";
import ClientsWeServe from "../Component/Servicase/ClientsWeServe";
import ProcessSteps from "../Component/Servicase/ProcessSteps";
import GlobalReach from "../Component/Servicase/GlobalReach";
import Testimonials from "../Component/Servicase/Testimonials";
import Certifications from "../Component/Servicase/Certifications";

const Servicase = () => {
  return (
    <>
      <ServicesHero />
      <ServicesList />
      <ClientsWeServe />
      <ProcessSteps />
      <GlobalReach />
      <Certifications />
      <Testimonials />
    </>
  );
};

export default Servicase;
