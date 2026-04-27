import electricianServices from "./electrician";
import homeCleaningServices from "./homeCleaning";
import installationServices from "./homeinstallService";
import homeServices from "./homeServices";
import latestService from "./latestService";
import { mostBookedServices } from "./mostBooked";
import plumberServices from "./plumber";


export const allServices = [
    ...electricianServices,
    ...homeCleaningServices,
    ...installationServices,
    ...homeServices,
    ...latestService,
    ...mostBookedServices,
    ...plumberServices
    
];
