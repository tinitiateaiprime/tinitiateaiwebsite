import type { NextConfig } from 'next';
const nextConfig:NextConfig={
  output: 'standalone',
  async redirects(){return [
    {source:'/company',destination:'/about',permanent:true},
    {source:'/it-training',destination:'/training',permanent:true},
    {source:'/demos',destination:'/masterclasses',permanent:true},
    {source:'/academy',destination:'/masterclasses',permanent:true},
    {source:'/login',destination:'/masterclasses',permanent:true},
    {source:'/signup',destination:'/masterclasses',permanent:true},
    {source:'/checkout',destination:'/courses',permanent:true},
    {source:'/it-development/:path*',destination:'/services',permanent:true},
    {source:'/remote-consulting/:path*',destination:'/services',permanent:true},
    {source:'/it-career-guidance',destination:'/training',permanent:true},
    {source:'/basics-to-advanced-learning',destination:'/courses',permanent:true},
    {source:'/hands-on-coding-exercises',destination:'/masterclasses',permanent:true},
    {source:'/mock-interviews',destination:'/training',permanent:true},
    {source:'/resume-building',destination:'/training',permanent:true},
    {source:'/job-placement-support',destination:'/training',permanent:true},
    // Temporary until these pages are built (footer links follow the kaushik-branch site).
    {source:'/pricing',destination:'/request-callback?course=Program%20pricing',permanent:false},
    {source:'/training/:slug',destination:'/training',permanent:false},
    {source:'/work-experience-program',destination:'/training',permanent:false},
    // The masterclass page lives at /masterclasses. Its earlier addresses lead there, and browsers keep the #course part.
    {source:'/demo',destination:'/masterclasses',permanent:false},
    {source:'/demo/index.html',destination:'/masterclasses',permanent:false},
    // The old Academy home. The sync copies this file back on every build, so it is redirected and not deleted.
    {source:'/masterclasses/index.html',destination:'/masterclasses',permanent:false},
  ]},
  // The masterclass page is static: public/demo holds its HTML, course text and pictures.
  async rewrites(){return [
    {source:'/masterclasses',destination:'/demo/index.html'},
  ]},
};
export default nextConfig;
