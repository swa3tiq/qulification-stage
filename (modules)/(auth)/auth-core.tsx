"use client";
import * as Clerk from "@clerk/elements/common";
import * as SignIn from "@clerk/elements/sign-in";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import Image from "next/image";
import {
  IconBrandDiscord,
  IconBrandGithub,
  IconBrandGoogle,
} from "@tabler/icons-react";
import { motion, Variants } from "motion/react";
import { Metadata } from "next";

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 300, damping: 25 },
  },
  exit: { opacity: 0, y: 50, scale: 0.95, transition: { duration: 0.2 } },
};

export default function AuthenticationCore() {
  return (
    <div className="grid w-full h-screen grow items-center px-4 sm:justify-center">
      <SignIn.Root>
        <Clerk.Loading>
          {(isGlobalLoading) => (
            <>
              <SignIn.Step name="start">
                <motion.div
                  variants={cardVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  key="visitor-qrcode"
                  className="text-center"
                >
                  <Card className="w-full sm:w-96">
                    <CardHeader className="flex flex-col items-center">
                      <Image
                        src={"/ctf.png"}
                        alt="ctf"
                        width={200}
                        height={200}
                      />
                      <CardTitle className="font-bold">
                        التسجيل كمتسابق
                      </CardTitle>
                      <CardDescription className="text-xs text-center">
                        يمكنك الاشتراك في المسابقة، سواء بتسجيل فريقك الخاص أو
                        الانضمام إلى فريق موجود، والمنافسة في أكبر مسابقة للأمن
                        السيبراني في العراق، بالإضافة إلى حضور المؤتمر والجلسات
                        الحوارية.{" "}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="grid gap-y-4">
                      <p className="flex items-center gap-x-3 text-sm text-muted-foreground before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border">
                        إختر طريقة للدخول
                      </p>
                      <div className="grid grid-cols-1 gap-2">
                        <Clerk.Connection name="google" asChild>
                          <Button
                            size="default"
                            variant="outline"
                            type="button"
                            disabled={isGlobalLoading}
                            className="w-full cursor-pointer"
                          >
                            <Clerk.Loading scope="provider:google">
                              {(isLoading) =>
                                isLoading ? (
                                  <Spinner />
                                ) : (
                                  <>
                                    Google{" "}
                                    <IconBrandGoogle
                                      size={20}
                                      className="text-primary"
                                    />
                                  </>
                                )
                              }
                            </Clerk.Loading>
                          </Button>
                        </Clerk.Connection>

                        <Clerk.Connection name="github" asChild>
                          <Button
                            size="default"
                            variant="outline"
                            type="button"
                            disabled={isGlobalLoading}
                            className="w-full cursor-pointer"
                          >
                            <Clerk.Loading scope="provider:github">
                              {(isLoading) =>
                                isLoading ? (
                                  <Spinner />
                                ) : (
                                  <>
                                    Github{" "}
                                    <IconBrandGithub
                                      size={20}
                                      className="text-primary"
                                    />
                                  </>
                                )
                              }
                            </Clerk.Loading>
                          </Button>
                        </Clerk.Connection>

                        <Clerk.Connection name="discord" asChild>
                          <Button
                            size="default"
                            variant="outline"
                            type="button"
                            disabled={isGlobalLoading}
                            className="w-full cursor-pointer"
                          >
                            <Clerk.Loading scope="provider:discord">
                              {(isLoading) =>
                                isLoading ? (
                                  <Spinner />
                                ) : (
                                  <>
                                    Discord{" "}
                                    <IconBrandDiscord
                                      size={20}
                                      className="text-primary"
                                    />
                                  </>
                                )
                              }
                            </Clerk.Loading>
                          </Button>
                        </Clerk.Connection>
                      </div>
                    </CardContent>
                    <CardFooter className="flex justify-center text-xs text-center">
                      <p>الحدث الوطني للأمن السيبراني 2025 ©</p>
                    </CardFooter>
                  </Card>
                </motion.div>
              </SignIn.Step>
            </>
          )}
        </Clerk.Loading>
      </SignIn.Root>
    </div>
  );
}
