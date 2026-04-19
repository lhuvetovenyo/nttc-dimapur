import Iter "mo:core/Iter";
import Time "mo:core/Time";
import Int "mo:core/Int";
import Principal "mo:core/Principal";
import Order "mo:core/Order";
import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Runtime "mo:core/Runtime";
import Text "mo:core/Text";
import Set "mo:core/Set";



actor {
  // --- Migration: preserve old stable vars to avoid upgrade compatibility errors ---
  // These were previously managed by the authorization mixin; now dropped safely.
  type UserRole = { #admin; #guest; #user };
  type UserProfile = { name : Text };
  // Stable declarations matching old types — values are discarded after upgrade
  stable var _legacyAdminAssigned : Bool = false;

  // --- Inline Admin Access Control ---
  let adminPrincipals = Set.empty<Principal>();

  func initAdmins() {
    let nttcAdmin = Principal.fromText("t2nzl-3ojzk-hwqzw-ra6t5-qjaw4-2vz6o-ifnw5-qgeff-baqom-tu4vy-jae");
    adminPrincipals.add(nttcAdmin);
  };

  // Initialize admins
  do { initAdmins() };

  func isAdmin(caller : Principal) : Bool {
    adminPrincipals.contains(caller)
  };

  public shared ({ caller }) func isCallerAdmin() : async Bool {
    isAdmin(caller)
  };

  // Content Types
  type ComponentId = Text;

  // Singleton Content Types
  public type HeroContent = {
    headline : Text;
    tagline : Text;
    ctaButtonText : Text;
    backgroundImageUrl : Text;
  };

  public type AboutContent = {
    mission : Text;
    vision : Text;
    history : Text;
  };

  public type ContactInfo = {
    address : Text;
    phone : Text;
    email : Text;
    mapEmbedUrl : Text;
  };

  // List Content Types
  public type Program = {
    title : Text;
    description : Text;
    iconName : Text;
    order : Nat;
  };

  module Program {
    public func compare(p1 : Program, p2 : Program) : Order.Order {
      Nat.compare(p1.order, p2.order);
    };
  };

  public type News = {
    id : Text;
    title : Text;
    summary : Text;
    content : Text;
    timestamp : Int;
    imageUrl : Text;
    published : Bool;
  };

  module News {
    public func compare(n1 : News, n2 : News) : Order.Order {
      Int.compare(n1.timestamp, n2.timestamp);
    };
  };

  public type Event = {
    id : Text;
    title : Text;
    description : Text;
    timestamp : Int;
    location : Text;
    published : Bool;
  };

  module Event {
    public func compare(e1 : Event, e2 : Event) : Order.Order {
      Int.compare(e1.timestamp, e2.timestamp);
    };
  };

  public type Staff = {
    name : Text;
    role : Text;
    department : Text;
    bio : Text;
    photoUrl : Text;
    order : Nat;
  };

  module Staff {
    public func compare(s1 : Staff, s2 : Staff) : Order.Order {
      Nat.compare(s1.order, s2.order);
    };
  };

  public type GalleryImage = {
    imageUrl : Text;
    caption : Text;
    order : Nat;
  };

  module GalleryImage {
    public func compare(g1 : GalleryImage, g2 : GalleryImage) : Order.Order {
      Nat.compare(g1.order, g2.order);
    };
  };

  public type ContactSubmission = {
    id : Text;
    name : Text;
    email : Text;
    message : Text;
    timestamp : Int;
    read : Bool;
  };

  public type LandingPageContent = {
    hero : HeroContent;
    about : AboutContent;
    contactInfo : ContactInfo;
  };

  // Persistent State
  var heroContent : HeroContent = {
    headline = "Nagaland Tool Room & Training Centre";
    tagline = "Empowering Nagaland's Workforce with Technical Excellence";
    ctaButtonText = "Explore Programs";
    backgroundImageUrl = "https://nttcdimapur.org.in/wp-content/uploads/2015/06/DSCF9699.jpg";
  };

  var aboutContent : AboutContent = {
    mission = "To provide quality technical education and skill development to the youth of Nagaland and the North East region.";
    vision = "To be the premier centre of technical excellence in the North East, producing skilled manpower for industry and society.";
    history = "Established in 1993 under the Ministry of MSME, Government of India, NTTC Dimapur has been training skilled technicians for over three decades.";
  };

  var contactInfo : ContactInfo = {
    address = "Industrial Estate, Dimapur - 797112, Nagaland, India";
    phone = "+91-386-2231940";
    email = "nttcdimapur@gmail.com";
    mapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3577.1!2d93.7264!3d25.9074!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjXCsDU0JzI2LjYiTiA5M8KwNDMnMzUuMSJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin";
  };

  // Site theme/appearance setting
  var siteTheme : Text = "default";

  // List Content State
  let programs = Map.empty<ComponentId, Program>();
  let newsPosts = Map.empty<ComponentId, News>();
  let events = Map.empty<ComponentId, Event>();
  let staffMembers = Map.empty<ComponentId, Staff>();
  let galleryImages = Map.empty<ComponentId, GalleryImage>();
  let contactSubmissions = Map.empty<ComponentId, ContactSubmission>();

  // ID Tracking
  var nextId = 1;

  func generateId() : ComponentId {
    let id = nextId.toText();
    nextId += 1;
    id;
  };

  func getContentById<T>(map : Map.Map<ComponentId, T>, contentType : Text, id : ComponentId) : T {
    switch (map.get(id)) {
      case (null) { Runtime.trap(contentType # " with id " # id # " does not exist") };
      case (?content) { content };
    };
  };

  // Public Content Queries
  public query func getHeroContent() : async HeroContent { heroContent };
  public query func getAboutContent() : async AboutContent { aboutContent };
  public query func getContactInfo() : async ContactInfo { contactInfo };

  // Site Theme
  public query func getSiteTheme() : async Text { siteTheme };

  public shared ({ caller }) func updateSiteTheme(theme : Text) : async () {
    if (not isAdmin(caller)) {
      Runtime.trap("Unauthorized: Only admins can update the site theme");
    };
    siteTheme := theme;
  };

  // List Content Queries
  public query func getAllPrograms() : async [Program] {
    programs.values().toArray().sort();
  };

  public query func getAllNews() : async [News] {
    newsPosts.values().toArray().sort();
  };

  public query func getPublishedNews() : async [News] {
    newsPosts.values().toArray().filter(func(n) { n.published }).sort();
  };

  public query func getAllEvents() : async [Event] {
    events.values().toArray().sort();
  };

  public query func getPublishedEvents() : async [Event] {
    events.values().toArray().filter(func(e) { e.published }).sort();
  };

  public query func getAllStaff() : async [Staff] {
    staffMembers.values().toArray().sort();
  };

  public query func getAllGalleryImages() : async [GalleryImage] {
    galleryImages.values().toArray().sort();
  };

  public query func getLandingPageContent() : async LandingPageContent {
    {
      hero = heroContent;
      about = aboutContent;
      contactInfo;
    };
  };

  // Content Management (Admin-only)
  public shared ({ caller }) func updateHeroContent(content : HeroContent) : async () {
    if (not isAdmin(caller)) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    heroContent := content;
  };

  public shared ({ caller }) func updateAboutContent(content : AboutContent) : async () {
    if (not isAdmin(caller)) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    aboutContent := content;
  };

  public shared ({ caller }) func updateContactInfo(content : ContactInfo) : async () {
    if (not isAdmin(caller)) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    contactInfo := content;
  };

  // Programs CRUD
  public shared ({ caller }) func createProgram(program : Program) : async ComponentId {
    if (not isAdmin(caller)) { Runtime.trap("Unauthorized") };
    let id = generateId();
    programs.add(id, program);
    id;
  };

  public shared ({ caller }) func updateProgram(id : ComponentId, program : Program) : async () {
    if (not isAdmin(caller)) { Runtime.trap("Unauthorized") };
    if (not programs.containsKey(id)) { Runtime.trap("Program does not exist") };
    programs.add(id, program);
  };

  public shared ({ caller }) func deleteProgram(id : ComponentId) : async () {
    if (not isAdmin(caller)) { Runtime.trap("Unauthorized") };
    programs.remove(id);
  };

  // News CRUD
  public shared ({ caller }) func createNews(news : News) : async ComponentId {
    if (not isAdmin(caller)) { Runtime.trap("Unauthorized") };
    let id = generateId();
    newsPosts.add(id, news);
    id;
  };

  public shared ({ caller }) func updateNews(id : ComponentId, news : News) : async () {
    if (not isAdmin(caller)) { Runtime.trap("Unauthorized") };
    if (not newsPosts.containsKey(id)) { Runtime.trap("News post does not exist") };
    newsPosts.add(id, news);
  };

  public shared ({ caller }) func deleteNews(id : ComponentId) : async () {
    if (not isAdmin(caller)) { Runtime.trap("Unauthorized") };
    newsPosts.remove(id);
  };

  // Events CRUD
  public shared ({ caller }) func createEvent(event : Event) : async ComponentId {
    if (not isAdmin(caller)) { Runtime.trap("Unauthorized") };
    let id = generateId();
    events.add(id, event);
    id;
  };

  public shared ({ caller }) func updateEvent(id : ComponentId, event : Event) : async () {
    if (not isAdmin(caller)) { Runtime.trap("Unauthorized") };
    if (not events.containsKey(id)) { Runtime.trap("Event does not exist") };
    events.add(id, event);
  };

  public shared ({ caller }) func deleteEvent(id : ComponentId) : async () {
    if (not isAdmin(caller)) { Runtime.trap("Unauthorized") };
    events.remove(id);
  };

  // Staff CRUD
  public shared ({ caller }) func createStaff(staff : Staff) : async ComponentId {
    if (not isAdmin(caller)) { Runtime.trap("Unauthorized") };
    let id = generateId();
    staffMembers.add(id, staff);
    id;
  };

  public shared ({ caller }) func updateStaff(id : ComponentId, staff : Staff) : async () {
    if (not isAdmin(caller)) { Runtime.trap("Unauthorized") };
    if (not staffMembers.containsKey(id)) { Runtime.trap("Staff member does not exist") };
    staffMembers.add(id, staff);
  };

  public shared ({ caller }) func deleteStaff(id : ComponentId) : async () {
    if (not isAdmin(caller)) { Runtime.trap("Unauthorized") };
    staffMembers.remove(id);
  };

  // Gallery CRUD
  public shared ({ caller }) func createGalleryImage(image : GalleryImage) : async ComponentId {
    if (not isAdmin(caller)) { Runtime.trap("Unauthorized") };
    let id = generateId();
    galleryImages.add(id, image);
    id;
  };

  public shared ({ caller }) func updateGalleryImage(id : ComponentId, image : GalleryImage) : async () {
    if (not isAdmin(caller)) { Runtime.trap("Unauthorized") };
    if (not galleryImages.containsKey(id)) { Runtime.trap("Image does not exist") };
    galleryImages.add(id, image);
  };

  public shared ({ caller }) func deleteGalleryImage(id : ComponentId) : async () {
    if (not isAdmin(caller)) { Runtime.trap("Unauthorized") };
    galleryImages.remove(id);
  };

  // Contact Submissions
  public shared func submitContact(name : Text, email : Text, message : Text) : async ComponentId {
    let id = generateId();
    let submission : ContactSubmission = {
      id;
      name;
      email;
      message;
      timestamp = Time.now();
      read = false;
    };
    contactSubmissions.add(id, submission);
    id;
  };

  public query ({ caller }) func getAllContactSubmissions() : async [ContactSubmission] {
    if (not isAdmin(caller)) { Runtime.trap("Unauthorized") };
    contactSubmissions.values().toArray();
  };

  public shared ({ caller }) func markContactAsRead(id : ComponentId) : async () {
    if (not isAdmin(caller)) { Runtime.trap("Unauthorized") };
    let submission = getContentById(contactSubmissions, "ContactSubmission", id);
    let updated : ContactSubmission = {
      id = submission.id;
      name = submission.name;
      email = submission.email;
      message = submission.message;
      timestamp = submission.timestamp;
      read = true;
    };
    contactSubmissions.add(id, updated);
  };

  public shared ({ caller }) func deleteContactSubmission(id : ComponentId) : async () {
    if (not isAdmin(caller)) { Runtime.trap("Unauthorized") };
    contactSubmissions.remove(id);
  };
};
