import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import { FEATURES, STEPS, TESTIMONIALS } from "@/lib/landing";

export default function LandingPage() {
  return (
    <div className="flex flex-col pt-16">
      {/* ───── Hero ───── */}
      <section className="relative mt-20 pb-20 px-5 overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 text-center space-y-8">
          <Badge variant="outline" className="bg-green-100 text-green-700">
            Split expenses. Simplify life.
          </Badge>

          <h1 className="mx-auto max-w-5xl text-4xl font-extrabold md:text-7xl leading-tight bg-gradient-to-r from-green-600 via-emerald-500 to-green-700 bg-clip-text text-transparent">
            The smartest way to split expenses with friends
          </h1>

          <p className="mx-auto max-w-[720px] text-gray-500 md:text-lg">
            Track shared expenses, split bills effortlessly, and settle up
            quickly. Never worry about who owes who again.
          </p>

          <div className="flex flex-col items-center gap-4 sm:flex-row justify-center">
            <Button
              asChild
              size="lg"
              className="rounded-full px-8 bg-green-600 hover:bg-green-700 shadow-lg hover:shadow-xl transition"
            >
              <Link href="/dashboard">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-full px-8 border-green-600 text-green-600 "
            >
              <Link href="#how-it-works">See How It Works</Link>
            </Button>
          </div>
        </div>

        {/* Hero Image */}
        <div className="container mx-auto max-w-5xl mt-16">
          <div className="gradient p-1 rounded-2xl shadow-2xl overflow-hidden">
            <Image
              src="/banner1.jpg"
              width={1280}
              height={720}
              alt="Banner"
              className="rounded-xl object-cover"
              priority
            />
          </div>
          <div className="gradient p-1 rounded-2xl shadow-2xl overflow-hidden">
            <Image
              src="/banner2.jpg"
              width={1280}
              height={720}
              alt="Banner"
              className="rounded-xl object-cover"
              priority
            />
          </div>
          <div className="gradient p-1 rounded-2xl shadow-2xl overflow-hidden">
            <Image
              src="/banner3.jpg"
              width={1280}
              height={720}
              alt="Banner"
              className="rounded-xl object-cover"
              priority
            />
          </div>
          <div className="gradient p-1 rounded-2xl shadow-2xl overflow-hidden">
            <Image
              src="/banner4.jpg"
              width={1280}
              height={720}
              alt="Banner"
              className="rounded-xl object-cover"
              priority
            />
          </div>
        </div>
      </section>

      {/* ───── Features ───── */}
      <section id="features" className=" py-20">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <Badge variant="outline" className="bg-green-100 text-green-700">
            Features
          </Badge>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold text-white">
            Everything you need to split expenses
          </h2>
          <p className="mx-auto mt-3 max-w-[700px] text-gray-500 md:text-lg">
            Our platform provides all the tools you need to handle shared
            expenses with ease.
          </p>

          <div className="mx-auto mt-12 grid max-w-5xl gap-8 md:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(({ title, Icon, bg, color, description }) => (
              <Card
                key={title}
                className="flex flex-col items-center space-y-4 p-8 text-center rounded-2xl shadow-sm hover:shadow-md transition"
              >
                <div className={`rounded-full p-4 ${bg} shadow-inner`}>
                  <Icon className={`h-7 w-7 ${color}`} />
                </div>

                <h3 className="text-xl font-semibold">{title}</h3>
                <p className="text-gray-500">{description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ───── How it works ───── */}
      <section id="how-it-works" className="py-20">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <Badge variant="outline" className="bg-green-100 text-green-700">
            How It Works
          </Badge>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold ">
            Splitting expenses has never been easier
          </h2>
          <p className="mx-auto mt-3 max-w-[700px] text-gray-500 md:text-lg">
            Follow these simple steps to start tracking and splitting expenses
            with friends.
          </p>

          <div className="mx-auto mt-12 grid max-w-5xl gap-10 md:grid-cols-3">
            {STEPS.map(({ label, title, description }) => (
              <div
                key={label}
                className="flex flex-col items-center space-y-4 p-6 rounded-xl bg-black border border-white hover:bg-gray-900 transition"

              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-lg font-bold text-green-600 shadow">
                  {label}
                </div>
                <h3 className="text-lg font-semibold">{title}</h3>
                <p className="text-gray-300 text-center">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───── Testimonials ───── */}
      <section className=" py-20">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <Badge variant="outline" className="bg-green-100 text-green-700">
            Testimonials
          </Badge>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold text-white">
            What our users are saying
          </h2>

          <div className="mx-auto mt-12 grid max-w-5xl gap-8 md:grid-cols-2 lg:grid-cols-3">
            {TESTIMONIALS.map(({ quote, name, role, image }) => (
              <Card
                key={name}
                className="flex flex-col justify-between rounded-xl shadow-sm hover:shadow-md transition"
              >
                <CardContent className="space-y-4 p-6">
                  <p className="text-gray-300 italic">“{quote}”</p>
                  <div className="flex items-center space-x-3">
                    <Avatar>
                      <AvatarImage src={image} alt={name} />
                      <AvatarFallback className="uppercase">
                        {name.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="text-left">
                      <p className="text-sm font-medium">{name}</p>
                      <p className="text-sm text-muted-foreground">{role}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* ───── Call-to-Action ───── */}
      <section className="py-20 bg-gradient-to-r from-green-700 via-green-600 to-emerald-500">
        <div className="container mx-auto px-4 md:px-6 text-center space-y-6">
          <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl text-white">
            Ready to simplify expense sharing?
          </h2>
          <p className="mx-auto max-w-[600px] text-green-100 md:text-lg">
            Join thousands of users who have made splitting expenses
            stress-free.
          </p>
          <Button
            asChild
            size="lg"
            className="rounded-full px-8 bg-white text-green-700 hover:bg-green-50 shadow-lg"
          >
            <Link href="/dashboard">
              Get Started
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

      {/* ───── Footer ───── */}
      <footer className="border-t py-12 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} <span className="font-semibold">SplitHub</span>. All rights reserved.
      </footer>
    </div>
  );
}
